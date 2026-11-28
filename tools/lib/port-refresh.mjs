import { execFileSync } from "node:child_process";
import { canonical, root } from "./port.mjs";

const baseline = "d5612b783dd75fa9bdceb2f6276bec2a451fe3b6";
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" });

function entries(content) {
  const { items, bundles = [], plugins = [], framework } = content;
  return [
    ...items.flatMap(({ id, kind, scanKey, contentSha256, behaviourSha256, editions = {} }) => [
      {
        reference: id,
        kind,
        ...(scanKey === undefined ? {} : { scanKey }),
        contentSha256,
        behaviourSha256,
      },
      ...Object.entries(editions).map(([client, edition]) => ({
        reference: `${id}@${client}`,
        kind: "edition",
        scanKey: edition.scanKey,
      })),
    ]),
    ...bundles.map(({ id, scanKey }) => ({ reference: id, kind: "bundle", scanKey })),
    ...plugins.flatMap(({ plugin, path, scanKey, folderScanKey }) => {
      const reference = `${framework.id}.plugin.${plugin ?? path}`;
      return [
        { reference, kind: "plugin", scanKey },
        ...(folderScanKey === undefined || folderScanKey === scanKey
          ? []
          : [
              {
                reference: `${reference}:full-folder`,
                kind: "full-plugin-folder",
                scanKey: folderScanKey,
              },
            ]),
      ];
    }),
  ];
}

export function refreshInventory(current) {
  const paths = git("ls-tree", "-r", "--name-only", baseline, "data").trim().split("\n");
  const before = paths
    .filter((path) => /^data\/[^/]+\/content\.json$/.test(path))
    .map((path) => JSON.parse(git("show", `${baseline}:${path}`)));
  const earlier = new Map(before.flatMap(entries).map((entry) => [entry.reference, entry]));
  const added = [];
  const changed = [];
  const reused = {};
  for (const collection of current) {
    let count = 0;
    for (const entry of entries(collection)) {
      const previous = earlier.get(entry.reference);
      earlier.delete(entry.reference);
      if (!previous) added.push(entry);
      else if (canonical(entry) !== canonical(previous)) changed.push({ previous, current: entry });
      else count += 1;
    }
    reused[collection.framework.id] = count;
  }
  return {
    baseline,
    added,
    changed,
    removed: [...earlier.values()],
    reused,
    scopedCursor: {
      previous: "b1fbf4b60ac6813b4583ccc356850dafcf492665",
      observed: "b7b93c36be9bcc36a74db438e0fd385d660bc559",
      unchangedTrees: {
        pstack: "971573532de6714a4ddff8ec39b52d021ebf161a",
        "harness/pstack/claude-code": "7f8353b7412793e2dd572244f52355c52ffc2b79",
      },
    },
    unchanged: ["anthropic", "ecc", "egm", "modern-web-guidance", "superpowers"],
    authored: ["project-basics", "web-artifacts"],
    unchangedNoticeOnly: ["shadcn-notice"],
  };
}
