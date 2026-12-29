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
      commit: "ffe5b0575bdb924da8acb0cea7967397909d2119",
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
      "git-sha1:8ebd029efc52cf59a165977728d538043d28d561",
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
      ["archify.skill.archify", "git-sha1:773b39bc84f300ccfeed319abd138aac99f6ac64", 814],
      ["archify.skill.archify-pr", "git-sha1:c61ed953709d7a2ee4334925cba581f20d243eb7", 4],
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
        commit: "658a9d0ff51e087300d864d8fa3569426337f997",
        subpath: "skills/i-have-adhd",
      }),
    );
    expect(family.items).toMatchObject([
      {
        id: "i-have-adhd.skill.i-have-adhd",
        scanKey: "git-sha1:e7eccf21fb5f410ad08e5ae2c04838b21530f0ba",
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
