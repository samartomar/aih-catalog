import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fetchSource } from "../dist/catalog/node.js";
import { buildContent } from "../dist/catalog/producer.js";
import { findItems } from "../dist/catalog/source.js";
import { discoveredFile, root, sha256 } from "./lib/port.mjs";

export const offeringPins = {
  hyperframes: {
    repository: "https://github.com/heygen-com/hyperframes",
    commit: "ffe5b0575bdb924da8acb0cea7967397909d2119",
    subpath: "skills",
  },
  impeccable: {
    repository: "https://github.com/pbakaus/impeccable",
    commit: "627cccb231eb9d83bd38ef8bcdbbae0fca7d3048",
  },
  archify: {
    repository: "https://github.com/tt-a1i/archify",
    commit: "4e9bcf344738873b4ae4601aee8be5a47262ddfa",
  },
  "i-have-adhd": {
    repository: "https://github.com/ayghri/i-have-adhd",
    commit: "658a9d0ff51e087300d864d8fa3569426337f997",
  },
  openspec: {
    repository: "https://github.com/Fission-AI/OpenSpec",
    commit: "7c853de78c51fc31a2728296f38eae754b9798d5",
  },
  context7: {
    repository: "https://github.com/upstash/context7",
    commit: "b7915d6cb5a7862d889c4b28b25bc2051ad3ea83",
  },
};

const facts = {
  hyperframes: {
    name: "HyperFrames",
    category: "domain-skills",
    licence: "Apache-2.0",
    paths: ["skills/*/"],
    setup:
      // CLI version checked 2026-12-28 against pinned packages/cli/package.json and npm package hyperframes.
      "The standalone skills are the nine documented public skills. Place related skills together when a skill names a sibling. The separate renderer needs the HyperFrames CLI, Node.js 22 or later, and FFmpeg. The inspected tree declares CLI 0.10.81, and the npm package hyperframes 0.10.81 is published and requires Node.js 22.19.0 or later.",
    omitted: {
      "native plugin and hosted MCP":
        "The plugin covers the full repository with links and files outside the skill source limit. The separate hosted MCP is not part of the standalone skill installation.",
      "packages/cli/src/audio/scripts": "Git mode 120000 outside the public skills subtree.",
      "packages/producer/tests/render-symlinked-assets/src/shared":
        "Git mode 120000 outside the public skills subtree.",
      ".agents/skills/ and .claude/skills/":
        "Contributor skills excluded by the upstream public skill picker.",
      "skills/community/":
        "On-demand community skills, which upstream README (checked 2026-12-28) excludes from default npx hyperframes skills and plugin bundles; agent-wrapped also references media-use/audio/scripts/trusted_program.py outside its folder.",
      "registry/blocks/":
        "On-demand runtime component registry, not part of the standalone skill distribution.",
    },
  },
  impeccable: {
    name: "Impeccable",
    category: "domain-skills",
    licence: "Apache-2.0",
    paths: [
      ".agents/skills/impeccable/",
      ".agent/skills/impeccable/",
      ".claude/skills/impeccable/",
      ".cursor/skills/impeccable/",
      ".dsh/skills/impeccable/",
      ".github/skills/impeccable/",
      ".kiro/skills/impeccable/",
      ".opencode/skills/impeccable/",
    ],
    setup:
      // Installer version and engine range checked 2026-12-28 against pinned package.json and npm impeccable.
      "Catalog places the standalone skill. For the separate 4.13.22 installer and detector, upstream declares Node.js 18.19.0 or later. The OpenCode slash command also uses upstream's command file, outside the skill.",
    omitted: {
      "native plugins, hooks and subagents":
        "The documented manual skill installation excludes auto-running detector hooks and subagents. The first hook run can download the detector engine.",
      "other client-specific layouts":
        "The upstream files for clients with no matching Catalog profile are outside this port.",
    },
  },
  archify: {
    name: "Archify",
    category: "domain-skills",
    licence: "Apache-2.0 with MIT and third-party notices",
    paths: ["archify/", "archify-pr/"],
    setup:
      "Choose core Archify with the PR companion. Preserve the sibling skill layout and use a client with Node.js for the bundled renderer and validator.",
    omitted: {
      ".agents/skills/":
        "Repository maintenance skills; the public install names archify and archify-pr.",
      "DeepSeek Harness plugin":
        "A separately published npm plugin with different prerequisites and outputs.",
    },
  },
  "i-have-adhd": {
    name: "I Have ADHD",
    category: "domain-skills",
    licence: "MIT",
    paths: ["skills/i-have-adhd/"],
    setup:
      "Antigravity, Claude Code, Codex, GitHub Copilot, Cursor, dsh and Kimi receive the manually invoked standalone skill at project and user scope. Codex also receives the upstream agents/openai.yaml with its manual-invocation policy. Kiro receives rendered prompts and manual steering at both scopes. OpenCode receives a rendered project command; its profile has no user-scope manual-invocation route.",
    omitted: {
      ".cursor/skills/i-have-adhd/":
        "The separate upstream Cursor mirror has its own Scan result. The Catalog route uses the canonical standalone skill documented by upstream.",
      "agents/gemini.toml":
        "The standalone skill tree includes the upstream Gemini command. Catalog has no Gemini CLI profile, so it is not placed in plans.",
      "native plugins, hooks and extensions":
        "These separate installation routes include client-specific or always-on behavior outside the standalone skill.",
    },
  },
  openspec: {
    name: "OpenSpec",
    category: "workflow-framework",
    licence: "MIT",
    paths: ["skills/openspec*/"],
    setup:
      // Registry version and engine range checked 2026-12-28 against pinned package.json and npm.
      "Use the OpenSpec CLI to prepare the project with openspec init --tools none, which leaves client skill placement to Catalog. The registry package @fission-ai/openspec 2.5.0 requires Node.js 22.20.0 or later.",
    omitted: {
      ".agents/skills/ and test/fixtures/":
        "Repository-maintenance skills and historical generated exports are outside the public workflow.",
      "native installer":
        "The upstream installer and init write project and client state. This port only places the pinned skills over a prepared project.",
    },
  },
  context7: {
    name: "Context7",
    category: "ai-setup",
    licence: "MIT",
    paths: ["server.json", "skills/context7-mcp/"],
    setup:
      "The registry descriptor offers HTTPS streamable HTTP or the exact npm MCP package @upstash/context7-mcp 4.0.3. The local package requires Node.js 20.18.1 or later. Provider authentication is configured separately. Choose the MCP registration alongside the documentation lookup skill.",
    omitted: {
      "managed setup and qualification":
        "Catalog's managed setup supports native archives and Python wheels. Context7 offers a hosted service or Node package and has no managed setup record here.",
      "CLI and native client plugins":
        "CLI authentication and generated client plugins are separate from the selected MCP route.",
      "ECC's Context7":
        "The existing ECC component retains its own identifier, descriptor and Scan identity.",
    },
  },
};

const licenceHash = "4259155fb06f127687ee7b0a8a3682d45132db0f2da26cbc0b7a2d1e796436b8";
function hyperframesNotice(items) {
  const id = "hyperframes-license";
  const bytes = readFileSync(join(root, "data", "hyperframes", "authored", id, "LICENSE"));
  if (sha256(bytes) !== licenceHash)
    throw new Error("HyperFrames licence differs from the pinned upstream");
  return {
    id,
    source: { kind: "authored" },
    files: [{ path: "LICENSE", mode: "100644", sha256: licenceHash, bytes }],
    noticesFor: items.map(({ id: item }) => item),
  };
}

/** Paths and references resolve inside the exact upstream folder users install. */
function scopedSource(fetched, id, subpath) {
  const prefix = `${subpath}/`;
  const files = fetched.files
    .filter((file) => file.path.startsWith(prefix))
    .map((file) => ({ ...file, path: file.path.slice(prefix.length) }));
  if (files.length === 0) throw new Error(`Missing upstream folder ${subpath}`);
  return { id, source: { ...fetched.source, subpath }, files };
}

function rootNotices(fetched, id, items, required = ["LICENSE"], optional = ["NOTICE.md"]) {
  const files = fetched.files.filter(
    ({ path }) => required.includes(path) || optional.includes(path),
  );
  for (const path of required)
    if (!files.some((file) => file.path === path)) throw new Error(`Missing ${id} ${path}`);
  return {
    id: `${id}-notices`,
    source: fetched.source,
    files,
    noticesFor: items.map(({ id }) => id),
  };
}

function skill(source, name) {
  return {
    id: `${source.id}.skill.${name}`,
    kind: "skill",
    files: source.files.map((file) => discoveredFile(source.id, file)),
  };
}

function impeccable(fetched) {
  const id = "impeccable";
  const variants = {
    antigravity: ".agent",
    "claude-code": ".claude",
    copilot: ".github",
    cursor: ".cursor",
    dsh: ".dsh",
    kiro: ".kiro",
    opencode: ".opencode",
  };
  const primary = scopedSource(fetched, id, ".agents/skills/impeccable");
  const variantsByCli = Object.entries(variants).map(([cli, dir]) => [
    cli,
    scopedSource(fetched, `${id}-${cli}`, `${dir}/skills/impeccable`),
  ]);
  const items = [
    {
      ...skill(primary, id),
      editions: Object.fromEntries(
        variantsByCli.map(([cli, source]) => [
          cli,
          { files: source.files.map((file) => discoveredFile(source.id, file)) },
        ]),
      ),
    },
  ];
  return {
    primary,
    items,
    sources: [...variantsByCli.map(([, source]) => source), rootNotices(fetched, id, items)],
  };
}

function archify(fetched) {
  const primary = scopedSource(fetched, "archify", "archify");
  const companion = scopedSource(fetched, "archify-pr", "archify-pr");
  const core = skill(primary, "archify");
  const items = [
    core,
    {
      ...skill(companion, "archify-pr"),
      id: "archify.skill.archify-pr",
      dependencies: [core.id],
    },
  ];
  const notices = rootNotices(
    fetched,
    "archify",
    items,
    ["LICENSE", "LICENSE-MIT", "NOTICE", "THIRD_PARTY_NOTICES.md"],
    [],
  );
  return { primary, items, sources: [companion, notices] };
}

function iHaveAdhd(fetched) {
  const id = "i-have-adhd";
  const primary = scopedSource(fetched, id, "skills/i-have-adhd");
  const clientFiles = {
    "agents/openai.yaml": "codex",
    "agents/gemini.toml": "gemini",
  };
  const items = [
    {
      ...skill(primary, id),
      files: primary.files.map((file) => {
        const cli = clientFiles[file.path];
        return discoveredFile(id, file, cli === undefined ? {} : { cli });
      }),
    },
  ];
  return { primary, items, sources: [rootNotices(fetched, id, items, ["LICENSE"], [])] };
}

function offeringLayout(id, fetched, fail) {
  if (id === "impeccable") return impeccable(fetched);
  if (id === "archify") return archify(fetched);
  if (id === "i-have-adhd") return iHaveAdhd(fetched);
  const primary =
    id === "openspec"
      ? scopedSource(fetched, id, "skills")
      : { id, source: fetched.source, files: fetched.files };
  const selection =
    id === "context7"
      ? primary.files.filter(
          ({ path }) => path === "server.json" || path.startsWith("skills/context7-mcp/"),
        )
      : id === "hyperframes"
        ? // Top-level standalone skills only; skills/community/ is upstream's on-demand community set.
          primary.files.filter(({ path }) => !path.startsWith("community/"))
        : primary.files;
  const found = findItems(selection, { framework: id });
  if (found.status !== "ok") fail(`discovering ${id}: ${JSON.stringify(found).slice(0, 2000)}`);
  const items =
    id === "context7"
      ? found.items.map((item) =>
          item.kind === "skill" ? { ...item, dependencies: ["context7.mcp.context7"] } : item,
        )
      : found.items;
  const sources = [];
  if (id === "hyperframes") sources.push(hyperframesNotice(items));
  if (id === "openspec") sources.push(rootNotices(fetched, id, items));
  return { primary, items, sources };
}

export async function portOfferings(work, fail) {
  const results = await Promise.all(
    Object.entries(offeringPins).map(async ([id, pin]) => {
      const { name, category, paths, ...disposition } = facts[id];
      const { commit, ...source } = pin;
      const fetched = await fetchSource({ kind: "git", ...source, ref: commit }, { outDir: work });
      if (fetched.status !== "ok" || fetched.source.commit !== commit)
        fail(`fetching ${id}: ${JSON.stringify(fetched).slice(0, 2000)}`);
      const { primary, items, sources } = offeringLayout(id, fetched, fail);
      for (const { id: sourceId, files } of [primary, ...sources])
        if (files.some((file) => file.mode !== "100644" && file.mode !== "100755"))
          fail(`${sourceId} has a link or special file in the offering`);
      const built = await buildContent(primary.source, primary.files, items, {
        framework: { id, name, category },
        sources,
      });
      if (built.status !== "ok") fail(`building ${id}: ${JSON.stringify(built).slice(0, 4000)}`);
      const extraFiles = sources.flatMap((entry) =>
        entry.files.map((file) => ({ ...file, sourceId: entry.id })),
      );
      return [
        id,
        {
          built,
          files: primary.files,
          extraFiles,
          offering: { name, category, paths, route: "items", ...disposition },
        },
      ];
    }),
  );
  return Object.fromEntries(results);
}
