/**
 * Phase 1 of the packed-consumer replay, run inside the disposable consumer. It acquires the
 * Catalog data, the port report and fixtures through the installed package's `fetchSource`
 * at the packed commit. With `network` it also fetches real upstream pins. Codebase-memory-mcp
 * exceeds the whole-source limit, so the AI setup port's partial Git reader supplies its files.
 * Git's `write-tree` computes the hashes for journey 13 independently of Scan.
 * The local repositories are sources the harness itself names, as a person would type them, so
 * they are fetched with `fromUser`; `fetchSource` reads no local repository without it.
 * Prints one JSON object: the input identities.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  chmodSync,
  cpSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, sep } from "node:path";
import { fetchSource } from "@aihq/catalog/node";
import { readContent } from "@aihq/catalog/reader";
import { readPinnedGitFiles } from "../lib/pinned-git.mjs";
import { SCAN_FOLDER, SCAN_TREES } from "./fixtures.mjs";
import { canonical } from "./lib.mjs";

let text = "";
for await (const chunk of process.stdin) text += chunk;
const { repository, commit, inputs, network } = JSON.parse(text);
mkdirSync(inputs, { recursive: true });
const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
const executablePaths = [];
const specialFiles = {};

/** Keep Git modes alongside the materialized bytes for Windows, whose filesystem omits them. */
function materialise(folder, files) {
  const listing = [];
  const special = [];
  for (const file of files) {
    if (file.mode !== "100644" && file.mode !== "100755") {
      special.push(file);
      continue;
    }
    const target = join(folder, file.path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, file.bytes);
    chmodSync(target, file.mode === "100755" ? 0o755 : 0o644);
    if (file.mode === "100755") executablePaths.push(relative(inputs, target).split(sep).join("/"));
    listing.push(`${file.mode} ${file.sha256} ${file.path}`);
  }
  if (special.length > 0) specialFiles[relative(inputs, folder).split(sep).join("/")] = special;
  listing.sort();
  return { files: listing.length, sha256: sha(listing.join("\n")) };
}

async function fetchInto(name, candidate, { fromUser = false } = {}) {
  const outDir = mkdtempSync(join(tmpdir(), "aih-catalog-fetch-"));
  try {
    const result = await fetchSource(candidate, { outDir, fromUser });
    if (result.status !== "ok")
      throw new Error(`${name}: ${JSON.stringify(result).slice(0, 1000)}`);
    const identity = materialise(join(inputs, name), result.files);
    return { ...result.source, ...identity, skipped: result.skipped.length };
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
}

const identity = {};
for (const subpath of ["data", "port-report", "tests/fixtures"])
  identity[subpath] = await fetchInto(
    subpath,
    { kind: "git", repository, ref: commit, subpath },
    { fromUser: true },
  );
for (const source of Object.values(identity)) {
  if (source.commit !== commit) throw new Error(`fetched ${source.commit}, wanted ${commit}`);
  delete source.repository; // a machine path: the commit identifies the source
}

const sourceFolders = {};
if (network) {
  identity.upstream = {};
  const byPin = new Map();
  for (const folder of readdirSync(join(inputs, "data"), { withFileTypes: true })) {
    if (!folder.isDirectory() || folder.name === "qualifications") continue;
    const base = `data/${folder.name}`;
    const read = readContent(readFileSync(join(inputs, base, "content.json")));
    if (read.status !== "ok") throw new Error(`${base}: ${JSON.stringify(read).slice(0, 800)}`);
    const { items, bundles = [], plugins = [], sources } = read.content;
    const itemFiles = items.flatMap((item) => [
      ...item.files,
      ...Object.values(item.editions ?? {}).flatMap((edition) => edition.files),
    ]);
    const folderSources = new Set([...bundles, ...plugins].map((entry) => entry.sourceId));
    const keyedSources = new Set([...itemFiles.map((file) => file.sourceId), ...folderSources]);
    const folders = {};
    sourceFolders[folder.name] = folders;
    for (const record of sources.filter((source) => keyedSources.has(source.id))) {
      if (record.kind === "authored") {
        folders[record.id] =
          record.id === `${folder.name}-generated`
            ? `${base}/generated`
            : `${base}/authored/${record.id}`;
        continue;
      }
      if (record.kind !== "git") throw new Error(`${record.id}: unsupported inventory source`);
      const { repository, commit: ref, subpath } = record;
      const pin = JSON.stringify([repository, ref, subpath]);
      if (!byPin.has(pin)) {
        const target = `upstream/${folder.name}/${record.id}`;
        if (record.id === "cbm" && subpath === undefined && !folderSources.has(record.id)) {
          // CBM's vendored parsers exceed the public whole-source limit. Its keyed items
          // name individual files, so the port's partial Git reader can supply those blobs.
          const paths = new Set(
            itemFiles.filter((file) => file.sourceId === record.id).map((file) => file.sourcePath),
          );
          const work = mkdtempSync(join(tmpdir(), "aih-catalog-git-"));
          try {
            const files = readPinnedGitFiles(
              { repository, commit: ref },
              join(work, "repo"),
              (path) => paths.has(path),
            );
            identity.upstream[target] = {
              kind: "git",
              repository,
              commit: ref,
              paths: [...paths].sort(),
              ...materialise(join(inputs, target), files),
            };
          } finally {
            rmSync(work, { recursive: true, force: true });
          }
        } else {
          identity.upstream[target] = await fetchInto(target, {
            kind: "git",
            repository,
            ref,
            subpath,
          });
        }
        byPin.set(pin, target);
      }
      folders[record.id] = byPin.get(pin);
    }
  }
}

// Git's own tree hash of each journey 13 folder, computed by git itself.
const trees = {};
const parent = mkdtempSync(join(tmpdir(), "aih-catalog-tree-"));
try {
  for (const [name, layout] of Object.entries(SCAN_TREES)) {
    const folder = join(parent, name);
    const git = (...argv) =>
      execFileSync("git", ["-c", "core.hooksPath=/dev/null", ...argv], {
        cwd: folder,
        encoding: "utf8",
        env: { PATH: process.env.PATH, GIT_CONFIG_NOSYSTEM: "1", GIT_CONFIG_GLOBAL: "/dev/null" },
      }).trim();
    mkdirSync(folder);
    git("init", "--quiet");
    for (const [path, from] of Object.entries(layout)) {
      const entry = SCAN_FOLDER[from];
      const target = join(folder, path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, typeof entry === "string" ? entry : entry.text);
      chmodSync(target, typeof entry === "object" && entry.executable ? 0o755 : 0o644);
    }
    git("add", "--all");
    for (const [path, from] of Object.entries(layout)) {
      const entry = SCAN_FOLDER[from];
      const executable = typeof entry === "object" && entry.executable;
      git("update-index", executable ? "--chmod=+x" : "--chmod=-x", "--", path);
    }
    trees[name] = `git-sha1:${git("write-tree")}`;
  }
} finally {
  rmSync(parent, { recursive: true, force: true });
}

// Journey 14: a disposable data repository whose second commit adds one qualification (a
// fixture record) for codebase-memory-mcp on darwin-arm64, read back through fetchSource.
{
  const repo = mkdtempSync(join(tmpdir(), "aih-catalog-data-"));
  const git = (...argv) =>
    execFileSync(
      "git",
      [
        "-c",
        "core.hooksPath=/dev/null",
        "-c",
        "user.name=Consumer",
        "-c",
        "user.email=consumer@example.invalid",
        "-c",
        "commit.gpgsign=false",
        ...argv,
      ],
      {
        cwd: repo,
        encoding: "utf8",
        env: {
          PATH: process.env.PATH,
          GIT_CONFIG_NOSYSTEM: "1",
          GIT_CONFIG_GLOBAL: "/dev/null",
          GIT_AUTHOR_DATE: "2026-11-04T00:00:00Z",
          GIT_COMMITTER_DATE: "2026-11-04T00:00:00Z",
        },
      },
    ).trim();
  try {
    git("init", "--quiet", "--initial-branch=main");
    cpSync(join(inputs, "data", "cbm"), join(repo, "data", "cbm"), { recursive: true });
    cpSync(join(inputs, "data", "qualifications"), join(repo, "data", "qualifications"), {
      recursive: true,
    });
    const folder = join(repo, "data", "qualifications");
    const unknown = readdirSync(folder).find((name) => {
      const record = JSON.parse(readFileSync(join(folder, name), "utf8"));
      return (
        record.subject.aiSetup === "cbm.ai-setup.codebase-memory-mcp" &&
        record.subject.cell === "darwin-arm64" &&
        record.result.status === "unknown"
      );
    });
    if (!unknown) throw new Error("journey 14 needs the historical unknown Mac archive record");
    const contentPath = join(repo, "data", "cbm", "content.json");
    const document = JSON.parse(readFileSync(contentPath, "utf8"));
    const item = document.items.find((entry) => entry.kind === "ai-setup");
    // Hold the fixture's initial qualification references constant as real evidence accumulates.
    item.aiSetup.qualifications = [unknown.slice(0, -5)];
    writeFileSync(contentPath, canonical(document));
    git("add", "--all");
    git("commit", "--quiet", "-m", "data referencing the historical unknown record");
    const before = git("rev-parse", "HEAD");
    const added = canonical({
      ...JSON.parse(readFileSync(join(folder, unknown), "utf8")),
      result: { status: "qualified", run: "5".repeat(64), date: "2026-11-04" },
    });
    const addedSha = sha(added);
    writeFileSync(join(folder, `${addedSha}.json`), added);
    item.aiSetup.qualifications = [...item.aiSetup.qualifications, addedSha].sort();
    writeFileSync(contentPath, canonical(document));
    git("add", "--all");
    git("commit", "--quiet", "-m", "add a qualification");
    const after = git("rev-parse", "HEAD");
    for (const [name, ref] of [
      ["before", before],
      ["after", after],
    ]) {
      const outDir = mkdtempSync(join(tmpdir(), "aih-catalog-fetch-"));
      try {
        const result = await fetchSource(
          { kind: "git", repository: repo, ref, subpath: "data" },
          { outDir, fromUser: true },
        );
        if (result.status !== "ok")
          throw new Error(`journey 14 ${name}: ${JSON.stringify(result)}`);
        materialise(join(inputs, "data-commits", name), result.files);
      } finally {
        rmSync(outDir, { recursive: true, force: true });
      }
    }
    identity.dataCommits = {
      before: { commit: before },
      after: { commit: after, qualification: addedSha },
    };
  } finally {
    rmSync(repo, { recursive: true, force: true });
  }
}

process.stdout.write(
  JSON.stringify({
    identity,
    trees,
    executablePaths: executablePaths.sort(),
    sourceFolders,
    specialFiles,
  }),
);
