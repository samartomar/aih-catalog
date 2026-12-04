import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { planInstall, readContent } from "../../src/catalog/reader.js";
import { profile } from "./helpers.js";

const root = join(import.meta.dirname, "../..");
const content = (family: string) => {
  const read = readContent(readFileSync(join(root, "data", family, "content.json")));
  if (read.status !== "ok") throw new Error(JSON.stringify(read));
  return read.content;
};

describe("the inspected Catalog offerings", () => {
  it("places HyperFrames public skills together and preserves their scoped source and notice", () => {
    const family = content("hyperframes");
    expect(family.sources[0]).toMatchObject({
      subpath: "skills",
      commit: "a8332860c396e9224d42b7ea2a9cc8f42918c961",
    });
    expect(family.items).toHaveLength(9);
    const planned = planInstall(
      family.items.map((item) => item.id),
      [family],
      [profile("codex")],
      {
        scope: "project",
        data: null,
      },
    );
    expect(planned).toMatchObject({
      status: "ok",
      plan: expect.arrayContaining([
        expect.objectContaining({ op: "write", path: ".agents/skills/hyperframes/SKILL.md" }),
        expect.objectContaining({
          op: "write",
          path: ".aihq/notices/hyperframes/hyperframes-license/LICENSE",
        }),
      ]),
    });
  });

  it("places the Impeccable Claude edition instead of the general skill copy", () => {
    const family = content("impeccable");
    expect(family.sources).toContainEqual(
      expect.objectContaining({
        id: "impeccable-claude-code",
        subpath: ".claude/skills/impeccable",
      }),
    );
    const item = family.items[0];
    expect(item?.editions?.["claude-code"]?.scanKey).toBe(
      "git-sha1:e36698e60a001ebf0b86d102912c7e1de5cdd658",
    );
    expect(
      planInstall(["impeccable.skill.impeccable"], [family], [profile("claude-code")], {
        scope: "project",
        data: null,
      }),
    ).toMatchObject({
      status: "ok",
      plan: expect.arrayContaining([
        expect.objectContaining({
          op: "write",
          path: ".claude/skills/impeccable/SKILL.md",
          from: expect.objectContaining({
            sourceId: "impeccable-claude-code",
            sourcePath: "SKILL.md",
          }),
        }),
      ]),
    });
  });

  it("keeps both exact Archify skills and their notices together in a PR skill plan", () => {
    const family = content("archify");
    expect(family.framework.category).toBe("domain-skills");
    expect(family.items.map(({ id, scanKey, files }) => [id, scanKey, files.length])).toEqual([
      ["archify.skill.archify", "git-sha1:e91df37318f9adec8b39150a2738beb4cd22bad5", 601],
      ["archify.skill.archify-pr", "git-sha1:1a83767ac96daab1c284ad37c7e6e4e233f864ef", 4],
    ]);
    expect(
      planInstall(["archify.skill.archify-pr"], [family], [profile("codex")], {
        scope: "project",
        data: null,
      }),
    ).toMatchObject({
      status: "incomplete",
      missing: expect.arrayContaining([
        expect.objectContaining({ reason: "dependency-not-selected" }),
      ]),
    });
    expect(
      planInstall(
        family.items.map(({ id }) => id),
        [family],
        [profile("codex")],
        {
          scope: "project",
          data: null,
        },
      ),
    ).toMatchObject({
      status: "ok",
      plan: expect.arrayContaining([
        expect.objectContaining({ op: "write", path: ".agents/skills/archify/SKILL.md" }),
        expect.objectContaining({ op: "write", path: ".agents/skills/archify-pr/SKILL.md" }),
        ...["LICENSE", "LICENSE-MIT", "NOTICE", "THIRD_PARTY_NOTICES.md"].map((file) =>
          expect.objectContaining({
            op: "write",
            path: `.aihq/notices/archify/archify-notices/${file}`,
          }),
        ),
      ]),
    });
  });

  it("plans the exact I Have ADHD skill and its notice for a combined client selection", () => {
    const family = content("i-have-adhd");
    expect(family.framework).toMatchObject({ name: "I Have ADHD", category: "domain-skills" });
    expect(family.sources).toContainEqual(
      expect.objectContaining({
        repository: "https://github.com/ayghri/i-have-adhd",
        commit: "08ef2113990e2578f5f3097763211f0d53dc0f87",
        subpath: "skills/i-have-adhd",
      }),
    );
    expect(family.items).toMatchObject([
      {
        id: "i-have-adhd.skill.i-have-adhd",
        scanKey: "git-sha1:759f1e56d0d2fdd3819d2a53b81e72767c08d914",
        userOnly: true,
        files: expect.arrayContaining([
          expect.objectContaining({ sourcePath: "SKILL.md" }),
          expect.objectContaining({ sourcePath: "agents/openai.yaml", cli: "codex" }),
          expect.objectContaining({ sourcePath: "agents/gemini.toml", cli: "gemini" }),
        ]),
      },
    ]);
    expect(family.items[0]?.files).toHaveLength(3);
    expect(family.items[0]?.editions).toBeUndefined();

    const planned = planInstall(
      ["i-have-adhd.skill.i-have-adhd"],
      [family],
      [profile("codex"), profile("cursor")],
      { scope: "project", data: null },
    );
    expect(planned.status).toBe("ok");
    if (planned.status !== "ok") throw new Error(JSON.stringify(planned));
    expect(planned.plan.map(({ op }) => op)).toEqual(["write", "write", "write"]);
    expect(planned.plan).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ path: ".agents/skills/i-have-adhd/SKILL.md" }),
        expect.objectContaining({ path: ".agents/skills/i-have-adhd/agents/openai.yaml" }),
        expect.objectContaining({ path: ".aihq/notices/i-have-adhd/i-have-adhd-notices/LICENSE" }),
      ]),
    );
  });

  it("places OpenSpec's public workflow skills without an installer step", () => {
    const family = content("openspec");
    expect(family.sources[0]?.subpath).toBe("skills");
    const planned = planInstall(
      ["openspec.skill.openspec", "openspec.skill.openspec-propose"],
      [family],
      [profile("codex")],
      {
        scope: "project",
        data: null,
      },
    );
    expect(planned.status).toBe("ok");
    if (planned.status !== "ok") throw new Error(JSON.stringify(planned));
    expect(planned.plan.every((step) => step.op === "write")).toBe(true);
    expect(planned.plan).toContainEqual(
      expect.objectContaining({
        op: "write",
        path: ".agents/skills/openspec-propose/SKILL.md",
      }),
    );
  });

  it("places Context7 as the pinned MCP registration plus its lookup skill", () => {
    const family = content("context7");
    expect(family.items.some((item) => item.kind === "ai-setup")).toBe(false);
    expect(
      planInstall(
        ["context7.mcp.context7", "context7.skill.context7-mcp"],
        [family],
        [profile("codex")],
        {
          scope: "project",
          data: null,
        },
      ),
    ).toMatchObject({
      status: "ok",
      plan: expect.arrayContaining([
        expect.objectContaining({
          op: "merge",
          key: "mcp_servers.context7",
          entry: expect.objectContaining({ command: "npx", args: ["@upstash/context7-mcp@4.0.3"] }),
        }),
      ]),
    });
  });
});
