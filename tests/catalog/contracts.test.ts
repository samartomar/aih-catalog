import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import { describe, expect, it } from "vitest";
import { fixtures, formats, schemas, toolProfiles } from "../../src/catalog/contracts.js";
import {
  readContent,
  readQualification,
  readRecipe,
  readToolProfile,
} from "../../src/catalog/reader.js";
import { parseSourceLink } from "../../src/catalog/source.js";
import { sortKeys } from "./helpers.js";

const root = resolve(import.meta.dirname, "../..");
const utf8 = (text: string) => new TextEncoder().encode(text);
const json = (path: string) => JSON.parse(readFileSync(join(root, path), "utf8"));
const NAMES = [
  "content",
  "content-0.2.0",
  "qualification",
  "recipe",
  "source-link",
  "tool-profile",
] as const;
type Name = (typeof NAMES)[number];
const URN: Record<Name, string> = {
  content: formats.content,
  "content-0.2.0": formats.contentV020,
  qualification: formats.qualification,
  recipe: formats.recipe,
  "source-link": formats.sourceLink,
  "tool-profile": formats.toolProfile,
};

/** A recipe folder is a Git plugin: its Agent Plugins metadata, beside `recipe.json`. */
const PLUGIN_JSON = utf8(
  JSON.stringify({
    name: "example-recipe",
    version: "0.1.0",
    description: "An example recipe plugin.",
    author: "Example",
    license: "Apache-2.0",
    keywords: ["aihq-recipe"],
  }),
);

const ajv = new Ajv2020({ allErrors: true, strictTypes: false });

it("carries Chrome guidance as two pinned skills with an opt-in items recipe", () => {
  const path = "data/modern-web-guidance/content.json";
  expect(readContent(readFileSync(join(root, path))).status).toBe("ok");
  const { sources, items } = json(path);
  expect(sources[0]).toMatchObject({
    repository: "https://github.com/GoogleChrome/modern-web-guidance",
    commit: "2b4aa13a72dd47cd135b06ce5abfccd92e19b24f",
    notices: [{ sourcePath: "LICENSE" }],
  });
  const identities = {
    "chrome-extensions": {
      key: "git-sha1:70ae21f9bbccb4d97c2748dffcc227f9ed07c6cf",
      files: 24,
      reference: "references/extensions/permissions.md",
    },
    "modern-web-guidance": {
      key: "git-sha1:94cd548883b7cd735ee0d2bdd723c68a212a0933",
      files: 212,
      reference: "guides/css/css-layout.md",
    },
  };
  expect(items.map((item: { name: string }) => item.name)).toEqual(Object.keys(identities));
  for (const item of items) {
    const name = item.name as keyof typeof identities;
    const { key, files, reference } = identities[name];
    expect(item).toMatchObject({ kind: "skill", scanKey: key });
    expect(item.files).toHaveLength(files);
    const paths = item.files.map((file: { sourcePath: string }) => file.sourcePath);
    expect(paths.every((sourcePath: string) => sourcePath.startsWith(`skills/${name}/`))).toBe(
      true,
    );
    expect(paths).toContain(`skills/${name}/${reference}`);
  }
  expect(json("port-report/remaining.json").recipes["modern-web-guidance-base"]).toMatchObject({
    routes: {},
    members: [],
    options: [
      { items: items.map((item: { id: string }) => ({ item: item.id, preTicked: false })) },
    ],
  });
});
const validators = Object.fromEntries(
  NAMES.map((name) => [name, ajv.compile(schemas[name] as object)]),
) as Record<Name, ReturnType<typeof ajv.compile>>;
const conforms = (name: Name, value: unknown): string[] => {
  const validate = validators[name];
  return validate(value)
    ? []
    : (validate.errors ?? []).map((error) => `${error.instancePath} ${error.message}`);
};

/** The reader each format has; a source-link result is produced by `parseSourceLink`. */
function read(name: Name, text: string): string {
  const bytes = utf8(text);
  if (name === "content" || name === "content-0.2.0") return readContent(bytes).status;
  if (name === "tool-profile") return readToolProfile(bytes).status;
  if (name === "qualification") return readQualification(bytes).status;
  if (name === "recipe") return readRecipe(PLUGIN_JSON, bytes).status;
  return conforms(name, JSON.parse(text)).length === 0 ? "ok" : "invalid";
}

describe("@aihq/catalog/contracts publishes versioned schemas and their fixtures", () => {
  it("names one schema per format version, identified by its URN", () => {
    expect(Object.keys(schemas).sort()).toEqual([...NAMES]);
    for (const name of NAMES) {
      const schema = schemas[name] as { $id: string; $schema: string };
      expect(schema.$id).toBe(URN[name]);
      expect(schema.$schema).toBe("https://json-schema.org/draft/2020-12/schema");
    }
  });

  it("gives one valid and one invalid fixture per schema", () => {
    expect(Object.keys(fixtures).sort()).toEqual(
      NAMES.flatMap((name) => [`${name}-invalid`, `${name}-valid`]).sort(),
    );
  });

  for (const name of NAMES) {
    it(`${name}: the valid fixture reads ok and conforms; the invalid one reads invalid and does not`, () => {
      const valid = fixtures[`${name}-valid`];
      const invalid = fixtures[`${name}-invalid`];
      expect(read(name, valid)).toBe("ok");
      expect(conforms(name, JSON.parse(valid))).toEqual([]);
      expect(JSON.parse(valid).schema).toBe(URN[name]);
      expect(read(name, invalid)).toBe("invalid");
      expect(conforms(name, JSON.parse(invalid))).not.toEqual([]);
    });
  }

  it("the valid source-link fixture is what parseSourceLink returns for its link", () => {
    const fixture = JSON.parse(fixtures["source-link-valid"]);
    const result = parseSourceLink(
      "https://github.com/example-org/example-skills/tree/v1.2.0/skills/review-notes",
    );
    expect(result).toEqual(fixture);
  });

  it("qualification schema and reader reject unpinned or non-isolated build provenance", () => {
    const valid = JSON.parse(fixtures["qualification-valid"]);
    const build = valid.observed.closure[0].build;
    const { source: _source, ...missingSource } = build;
    for (const bad of [
      missingSource,
      { ...build, isolated: false },
      { ...build, source: { ...build.source, file: "../source.tar.gz" } },
      { ...build, source: { ...build.source, sha256: "unknown" } },
      { ...build, source: { ...build.source, url: "HTTPS://example.org/source.tar.gz" } },
      { ...build, source: { ...build.source, url: "https://@example.org/source.tar.gz" } },
      { ...build, source: { ...build.source, url: " https://example.org/source.tar.gz" } },
      { ...build, dependencies: [{ ...build.dependencies[0], version: ">=84" }] },
      { ...build, dependencies: [{ ...build.dependencies[0], build }] },
    ]) {
      const document = {
        ...valid,
        observed: { ...valid.observed, closure: [{ ...valid.observed.closure[0], build: bad }] },
      };
      expect(conforms("qualification", document)).not.toEqual([]);
      const text = `${JSON.stringify(sortKeys(document), null, 2)}\n`;
      expect(readQualification(utf8(text)).status).toBe("invalid");
    }
  });
});

describe("the shipped tool profiles", () => {
  it("are the nine committed profile documents, byte for byte, and each reads ok", () => {
    const committed = readdirSync(join(root, "profiles"))
      .filter((file) => file.endsWith(".json"))
      .map((file) => file.slice(0, -".json".length))
      .sort();
    expect(committed).toEqual([
      "antigravity",
      "claude-code",
      "codex",
      "copilot",
      "cursor",
      "dsh",
      "kimi",
      "kiro",
      "opencode",
    ]);
    expect(Object.keys(toolProfiles).sort()).toEqual(committed);
    for (const id of committed) {
      const text = toolProfiles[id as keyof typeof toolProfiles];
      expect(text).toBe(readFileSync(join(root, "profiles", `${id}.json`), "utf8"));
      const read = readToolProfile(utf8(text));
      expect(read.status, id).toBe("ok");
      expect(conforms("tool-profile", JSON.parse(text)), id).toEqual([]);
    }
  });
});

describe("the schemas describe every committed document", () => {
  it("every data content file conforms to the content schema", () => {
    const frameworks = readdirSync(join(root, "data"), { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && entry.name !== "qualifications")
      .map((entry) => entry.name);
    expect(frameworks.length).toBeGreaterThanOrEqual(13);
    for (const framework of frameworks) {
      const content = json(`data/${framework}/content.json`);
      const version = content.schema === formats.content ? "content" : "content-0.2.0";
      expect(conforms(version, content), framework).toEqual([]);
    }
  });

  it("schema and reader agree: a settings restore takes <prior> once, as a whole argument", () => {
    const cbm = json("data/cbm/content.json") as {
      schema: string;
      items: { aiSetup?: { settings: { commands: { restore: { argv: string[] } }[] } } }[];
    };
    for (const argv of [
      ["config", "set", "watch", "false"],
      ["config", "set", "<prior>", "<prior>"],
      ["config", "set", "watch=<prior>"],
    ]) {
      const changed = structuredClone(cbm);
      const setup = changed.items.find((item) => item.aiSetup !== undefined)?.aiSetup;
      const [command] = setup?.settings.commands ?? [];
      if (command === undefined) throw new Error("cbm has no settings command");
      command.restore = { argv };
      const version = cbm.schema === formats.content ? "content" : "content-0.2.0";
      expect(conforms(version, changed), argv.join(" ")).not.toEqual([]);
      expect(read(version, JSON.stringify(changed)), argv.join(" ")).toBe("invalid");
    }
  });

  it("every committed qualification conforms to the qualification schema", () => {
    const files = readdirSync(join(root, "data", "qualifications"));
    expect(files.length).toBeGreaterThan(0);
    for (const file of files)
      expect(conforms("qualification", json(`data/qualifications/${file}`)), file).toEqual([]);
  });

  it("every drafted recipe, once given its format and data commit, conforms and reads ok", () => {
    const drafts = [
      ...Object.values(json("port-report/remaining.json").recipes as Record<string, object>),
      ...(json("port-report/ai-setup.json").recipes as object[]),
    ];
    expect(drafts.length).toBeGreaterThanOrEqual(8);
    const data = {
      repository: "https://github.com/samartomar/aih-catalog",
      commit: "0".repeat(40),
    };
    for (const draft of drafts) {
      const recipe = { schema: formats.recipe, ...draft, data };
      const id = (draft as { id: string }).id;
      expect(conforms("recipe", recipe), id).toEqual([]);
      expect(
        readRecipe(PLUGIN_JSON, utf8(`${JSON.stringify(sortKeys(recipe), null, 2)}\n`)).status,
        id,
      ).toBe("ok");
    }
  });
});
