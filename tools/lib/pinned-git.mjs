import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { devNull } from "node:os";
import { join } from "node:path";

/** Read selected blobs at the exact pin without checking out or executing anything. */
export function readPinnedGitFiles({ repository, commit, tag }, repo, select) {
  mkdirSync(repo);
  const emptyConfig = join(repo, "aihq-empty.gitconfig");
  writeFileSync(emptyConfig, "");
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !/^(?:GIT_|SSH_ASKPASS)/i.test(key)),
  );
  Object.assign(env, {
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: emptyConfig,
    GIT_TERMINAL_PROMPT: "0",
  });
  const git = (args) => {
    const result = spawnSync(
      "git",
      [
        "-c",
        `core.hooksPath=${devNull}`,
        "-c",
        "core.fsmonitor=false",
        "-c",
        "protocol.allow=never",
        "-c",
        "protocol.https.allow=always",
        ...args,
      ],
      { cwd: repo, env, maxBuffer: 256 * 1024 * 1024 },
    );
    if (result.status !== 0)
      throw new Error(`git ${args[0]}: ${String(result.stderr ?? result.error).slice(0, 500)}`);
    return result.stdout;
  };

  git(["init", "-q", "--bare", "--template="]);
  git(["fetch", "-q", "--depth=1", "--no-tags", "--filter=blob:none", "--", repository, commit]);
  const fetched = String(git(["rev-parse", "--verify", "FETCH_HEAD^{commit}"])).trim();
  if (fetched !== commit) throw new Error(`fetched ${fetched}, wanted ${commit}`);
  if (tag !== undefined) {
    const tagged = String(
      git(["ls-remote", "--", repository, `refs/tags/${tag}`, `refs/tags/${tag}^{}`]),
    )
      .split("\n")
      .map((line) => line.split("\t")[0]);
    if (!tagged.includes(commit)) throw new Error(`${repository} ${tag} no longer names ${commit}`);
  }

  const files = [];
  for (const line of String(git(["ls-tree", "-r", "-z", commit]))
    .split("\0")
    .filter(Boolean)) {
    const tab = line.indexOf("\t");
    const path = line.slice(tab + 1);
    const [mode, type] = line.slice(0, tab).split(" ");
    if (type !== "blob" || !select(path)) continue;
    if (mode !== "100644" && mode !== "100755") throw new Error(`${path} has mode ${mode}`);
    const bytes = new Uint8Array(git(["cat-file", "blob", `${commit}:${path}`]));
    const sha256 = createHash("sha256").update(bytes).digest("hex");
    files.push({ path, mode, sha256, bytes });
  }
  return files.sort((left, right) =>
    left.path < right.path ? -1 : left.path > right.path ? 1 : 0,
  );
}
