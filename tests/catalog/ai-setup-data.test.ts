/**
 * The committed AI setup data: the code-review-graph, codebase-memory-mcp and Serena framework
 * content, their qualifications as the recorded runs gave them, and the trio combination recipe
 * drafted in the port report. Nothing here is network-bound; the plans need no bytes.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  type Content,
  type PlanResult,
  planInstall,
  planRecipe,
  type Qualification,
  readContent,
  readQualification,
} from "../../src/catalog/reader.js";
import { profile, sha, sortKeys } from "./helpers.js";

const root = join(import.meta.dirname, "..", "..");
const REPORT = JSON.parse(readFileSync(join(root, "port-report/ai-setup.json"), "utf8"));
const DATA = { repository: "https://github.com/samartomar/aih-catalog", commit: "d".repeat(40) };
const SOURCE = { repository: "https://example.invalid/recipes", commit: "e".repeat(40) };

function content(framework: string): Content {
  const read = readContent(readFileSync(join(root, "data", framework, "content.json")));
  if (read.status !== "ok") throw new Error(JSON.stringify(read));
  return read.content;
}
const qualifications = readdirSync(join(root, "data/qualifications"))
  .sort()
  .map((name) => {
    const read = readQualification(readFileSync(join(root, "data/qualifications", name)));
    if (read.status !== "ok") throw new Error(`${name}: ${JSON.stringify(read)}`);
    return { name, ...read };
  });
const records = qualifications.map((entry) => entry.qualification as Qualification);
const contents = () => ["cbm", "crg", "serena"].map(content);
const planned = (result: PlanResult) => {
  if (result.status === "invalid" || result.status === "refused")
    throw new Error(JSON.stringify(result));
  return result;
};

describe("the refreshed code-review-graph skills", () => {
  const oldMcp = "crg.mcp.code-review-graph";
  const oldSetup = "crg.ai-setup.code-review-graph";
  const newMcp = "crg.mcp.code-review-graph-pypi";

  it("plans the exact separately released MCP version the current skills use", () => {
    const result = planned(
      planInstall(["crg.skill.explore-codebase", newMcp], [content("crg")], [profile("codex")], {
        scope: "project",
        data: DATA,
      }),
    );
    expect(result.status).toBe("ok");
    expect(result.plan).toContainEqual(
      expect.objectContaining({
        op: "merge",
        key: "mcp_servers.code-review-graph",
        entry: expect.objectContaining({
          command: "uvx",
          args: ["code-review-graph==2.4.0", "serve"],
        }),
      }),
    );
    expect(result.plan.some((step) => step.op === "acquire")).toBe(false);
  });

  it("reports a clash when both providers target the same client entry", () => {
    const result = planned(
      planInstall([oldMcp, oldSetup, newMcp], [content("crg")], [profile("codex")], {
        scope: "project",
        data: DATA,
        cell: "linux-x64",
        qualifications: records,
      }),
    );
    expect(result.status).toBe("incomplete");
    expect(result.clashes).toContainEqual(
      expect.objectContaining({
        key: "mcp_servers.code-review-graph",
        reason: "different-content",
        items: [oldMcp, newMcp],
      }),
    );
  });
});

describe("the committed qualifications", () => {
  it("binds the real native records to discoverable, conditionally scoped run evidence", () => {
    const run = "0d38c22cf7e89a5768d6bc2527288e116c1f73ef34dad428d34f3484ac0f83b4";
    const text = readFileSync(join(root, "validation/native", `${run}.json`), "utf8");
    expect(sha(text)).toBe(run);
    const facts = JSON.parse(text);
    expect(facts.interpreters.crg.version).toBe("3.15.2");
    expect(facts.interpreters.serena.version).toBe("3.14.10");
    expect(facts.auxiliaryPythonLanguageServer.install.requiresExplicitPreparation).toBe(true);
    const current = records.filter((entry) => entry.result.run === run);
    expect(current).toHaveLength(4);
    for (const record of current) {
      if (!("artifact" in record.observed) || !record.observed.closure) continue;
      const observed = record.observed;
      expect(observed.closure?.some((wheel) => wheel.file === observed.artifact.file)).toBe(false);
    }
    const sourceBuilt = current.flatMap((record) =>
      "artifact" in record.observed
        ? (record.observed.closure?.filter((wheel) => wheel.build) ?? [])
        : [],
    );
    expect(sourceBuilt.map((wheel) => `${wheel.name}==${wheel.version}`).sort()).toEqual([
      "PyYAML==6.0.2",
      "PyYAML==6.0.3",
      "proxy_tools==0.1.0",
      "tree-sitter==0.26.0",
    ]);
  });
  it("are canonical, named by their sha256, and keep each run's actual result", () => {
    for (const entry of qualifications) expect(entry.name).toBe(`${entry.sha256}.json`);
    const statuses = qualifications
      .map(({ qualification }) => {
        const subject = qualification.subject;
        return `${"aiSetup" in subject ? subject.aiSetup : subject.recipe} ${subject.cell} ${qualification.result.status}`;
      })
      .sort();
    expect(statuses).toEqual([
      "cbm.ai-setup.codebase-memory-mcp darwin-arm64 qualified",
      "cbm.ai-setup.codebase-memory-mcp darwin-arm64 unknown",
      "cbm.ai-setup.codebase-memory-mcp darwin-x64 unknown",
      "cbm.ai-setup.codebase-memory-mcp linux-arm64 qualified",
      "cbm.ai-setup.codebase-memory-mcp linux-arm64 unknown",
      "cbm.ai-setup.codebase-memory-mcp linux-x64 qualified",
      "cbm.ai-setup.codebase-memory-mcp linux-x64 qualified",
      "cbm.ai-setup.codebase-memory-mcp windows-arm64 qualified",
      "cbm.ai-setup.codebase-memory-mcp windows-arm64 unknown",
      "cbm.ai-setup.codebase-memory-mcp windows-x64 qualified",
      "cbm.ai-setup.codebase-memory-mcp windows-x64 unknown",
      "code-intelligence-trio darwin-arm64 qualified",
      "code-intelligence-trio linux-arm64 qualified",
      "code-intelligence-trio linux-x64 qualified",
      "code-intelligence-trio windows-x64 qualified",
      "crg.ai-setup.code-review-graph darwin-arm64 qualified",
      "crg.ai-setup.code-review-graph linux-arm64 qualified",
      "crg.ai-setup.code-review-graph linux-x64 blocked",
      "crg.ai-setup.code-review-graph linux-x64 blocked",
      "crg.ai-setup.code-review-graph linux-x64 qualified",
      "crg.ai-setup.code-review-graph windows-x64 qualified",
      "serena.ai-setup.serena darwin-arm64 qualified",
      "serena.ai-setup.serena linux-arm64 qualified",
      "serena.ai-setup.serena linux-x64 blocked",
      "serena.ai-setup.serena linux-x64 qualified",
      "serena.ai-setup.serena windows-x64 qualified",
    ]);
    expect(REPORT.combinationQualifications).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          recipe: "code-intelligence-trio",
          cell: "linux-x64",
          status: "qualified",
        }),
      ]),
    );
  });

  it("binds the Linux arm64 tools and combination to their configured-fixture run", () => {
    const run = "744341792510b7c9f0280d69c679f9d3881161d287ce2d29199823d6d1e7d0b8";
    const text = readFileSync(join(root, "validation/native", `${run}.json`), "utf8");
    expect(sha(text)).toBe(run);
    const facts = JSON.parse(text);
    expect(facts).toMatchObject({
      cell: "linux-arm64",
      runtime: { machine: "aarch64" },
      fixture: { outcome: "passed", queryRounds: 2, coexistingSessions: ["cbm", "crg", "serena"] },
      servers: { serena: { languageServer: { backend: "pyright", offlinePreparation: "passed" } } },
    });
    const entries = records.filter((entry) => entry.result.run === run);
    expect(
      entries.map(({ subject }) => ("recipe" in subject ? subject.recipe : subject.aiSetup)).sort(),
    ).toEqual([
      "cbm.ai-setup.codebase-memory-mcp",
      "code-intelligence-trio",
      "crg.ai-setup.code-review-graph",
      "serena.ai-setup.serena",
    ]);
    for (const { subject, result } of entries) {
      expect(subject.cell).toBe("linux-arm64");
      expect(result).toEqual({ status: "qualified", run, date: facts.date });
    }
  });

  it("are exactly the ones the AI setup items accept", () => {
    const accepted = contents()
      .flatMap((entry) => entry.items)
      .filter((item) => item.kind === "ai-setup")
      .flatMap((item) => (item.aiSetup as { qualifications: string[] }).qualifications)
      .sort();
    expect(accepted).toEqual(
      qualifications
        .filter((entry) => "aiSetup" in entry.qualification.subject)
        .map((entry) => entry.sha256)
        .sort(),
    );
  });
});

describe("the Windows qualifications", () => {
  const x64Run = "1e4fcc0cad6807f223f909b5e868a1120c18df6a1c8124a71c4d0c808fffec71";
  const arm64Run = "983f3975563d207cfef985f906ef0172608da30211d43b898c80f528e655d2c4";
  const cbm = "cbm.ai-setup.codebase-memory-mcp";
  const serena = "serena.ai-setup.serena";
  const trio = { ...REPORT.recipes[0], data: DATA };
  const profiles = [profile("claude-code"), profile("codex")];

  it.each([
    [
      "windows-x64",
      x64Run,
      [cbm, "code-intelligence-trio", "crg.ai-setup.code-review-graph", serena],
    ],
    ["windows-arm64", arm64Run, [cbm]],
  ])("binds %s records to the exact fixture run", (cell, run, subjects) => {
    const text = readFileSync(join(root, "validation/native", `${run}.json`), "utf8");
    expect(sha(text)).toBe(run);
    const facts = JSON.parse(text);
    expect(facts).toMatchObject({ cell, fixture: { outcome: "passed", queryRounds: 2 } });
    const entries = records.filter((entry) => entry.result.run === run);
    expect(
      entries.map(({ subject }) => ("recipe" in subject ? subject.recipe : subject.aiSetup)).sort(),
    ).toEqual(subjects);
    for (const { subject, result } of entries) {
      expect(subject.cell).toBe(cell);
      expect(result).toEqual({ status: "qualified", run, date: facts.date });
    }
    if (cell === "windows-arm64") {
      expect(facts.runtime.architecture).toEqual({ hostMachine: 0xaa64, processMachine: 0 });
      return;
    }
    expect(facts.fixture.coexistingSessions).toEqual(["cbm", "crg", "serena"]);
    expect(facts.servers.serena.languageServer).toMatchObject({
      backend: "pyright",
      offlinePreparation: "passed",
    });
    const observed = entries.find(
      ({ subject }) => "aiSetup" in subject && subject.aiSetup === serena,
    )?.observed;
    expect(observed && "closure" in observed && observed.closure).toContainEqual(
      expect.objectContaining({
        file: facts.servers.serena.proxyToolsBuild.wheel.file,
        sha256: facts.servers.serena.proxyToolsBuild.wheel.sha256,
        build: expect.objectContaining({
          source: expect.objectContaining({
            sha256: facts.servers.serena.proxyToolsBuild.source.sha256,
          }),
        }),
      }),
    );
  });

  it("uses the exact Windows x64 combination members and leaves the ARM64 trio unqualified", () => {
    const options = { scope: "project" as const, source: SOURCE, qualifications: records };
    const x64 = planned(
      planRecipe(trio, contents(), profiles, {}, { ...options, cell: "windows-x64" }),
    );
    expect(x64.status).toBe("ok");
    const members = qualifications
      .filter(
        ({ qualification }) =>
          qualification.result.run === x64Run && "aiSetup" in qualification.subject,
      )
      .map(({ sha256 }) => sha256)
      .sort();
    expect(
      x64.plan.flatMap((step) => (step.op === "acquire" ? [step.qualification] : [])).sort(),
    ).toEqual(members);

    const arm64 = planned(
      planRecipe(trio, contents(), profiles, {}, { ...options, cell: "windows-arm64" }),
    );
    expect(arm64.status).toBe("incomplete");
    expect(arm64.unavailable).toContainEqual(
      expect.objectContaining({
        recipe: "code-intelligence-trio",
        cell: "windows-arm64",
        reason: "no-qualification",
      }),
    );
    const arm64Member = qualifications.find(
      ({ qualification }) => qualification.result.run === arm64Run,
    );
    expect(
      arm64.plan.flatMap((step) =>
        step.op === "acquire" ? [[step.aiSetup, step.cell, step.qualification]] : [],
      ),
    ).toEqual([[cbm, "windows-arm64", arm64Member?.sha256]]);
  });
});

describe("the trio on Linux x64", () => {
  const trio = { ...REPORT.recipes[0], data: DATA };
  const plan = () =>
    planned(
      planRecipe(
        trio,
        contents(),
        [profile("claude-code"), profile("codex")],
        {},
        {
          scope: "project",
          source: SOURCE,
          cell: "linux-x64",
          qualifications: records,
        },
      ),
    );

  it("plans the exact qualified configured-fixture combination", () => {
    const result = plan();
    expect(result.status).toBe("ok");
    expect(
      result.unavailable.map((entry) => [
        entry.item ?? entry.recipe,
        entry.reason,
        entry.cause ?? "",
      ]),
    ).toEqual([]);
  });

  it("acquires codebase-memory-mcp from its qualified record and applies its settings with readbacks and restores", () => {
    const result = plan();
    const cbm = qualifications.find(
      (entry) =>
        entry.qualification.result.status === "qualified" &&
        entry.qualification.result.date === "2026-11-05" &&
        "aiSetup" in entry.qualification.subject &&
        entry.qualification.subject.aiSetup === "cbm.ai-setup.codebase-memory-mcp" &&
        (entry.qualification.subject as { cell: string }).cell === "linux-x64",
    );
    expect(result.plan.filter((step) => step.op === "acquire")).toHaveLength(3);
    expect(result.plan.filter((step) => step.op === "acquire")).toContainEqual(
      expect.objectContaining({
        aiSetup: "cbm.ai-setup.codebase-memory-mcp",
        into: ".aihq/ai-setup/codebase-memory-mcp/0.12.1/linux-x64/",
        executable: ".aihq/ai-setup/codebase-memory-mcp/0.12.1/linux-x64/codebase-memory-mcp",
        qualification: cbm?.sha256,
      }),
    );
    expect(
      result.plan
        .filter((step) => step.op === "tool-command")
        .map((step) => [
          ...(step as { argv: readonly string[] }).argv,
          (step as { readback: { expected: string } }).readback.expected,
        ]),
    ).toEqual([
      ["config", "set", "watcher_enabled", "false", "false"],
      ["config", "set", "auto_watch", "false", "false"],
      ["config", "set", "auto_index", "false", "false"],
    ]);
    // Removal sets each key back to the value its readback showed before the command ran.
    expect(
      result.plan
        .filter((step) => step.op === "tool-command")
        .map((step) => (step as { restore: { argv: readonly string[] } }).restore.argv),
    ).toEqual([
      ["config", "set", "watcher_enabled", "<prior>"],
      ["config", "set", "auto_watch", "<prior>"],
      ["config", "set", "auto_index", "<prior>"],
    ]);
  });

  it("configures each tool's server for each client with the trio's tool lists, and no installer", () => {
    const result = plan();
    const merges = result.plan.filter((step) => step.op === "merge") as {
      file: string;
      key: string;
      entry: Record<string, unknown>;
    }[];
    expect(merges.map((step) => `${step.file} ${step.key}`)).toEqual([
      ".codex/config.toml mcp_servers.code-review-graph",
      ".codex/config.toml mcp_servers.codebase-memory-mcp",
      ".codex/config.toml mcp_servers.serena",
      ".mcp.json /mcpServers/code-review-graph",
      ".mcp.json /mcpServers/codebase-memory-mcp",
      ".mcp.json /mcpServers/serena",
    ]);
    const codexCbm = merges[1]?.entry;
    expect(codexCbm).toMatchObject({
      command: ".aihq/ai-setup/codebase-memory-mcp/0.12.1/linux-x64/codebase-memory-mcp",
      args: ["--ui=false"],
      env: { CBM_DIAGNOSTICS: "false" },
    });
    expect(codexCbm?.disabled_tools).toContain("search_code");
    expect(codexCbm?.enabled_tools).toContain("manage_adr");
    expect(merges[5]?.entry.args).toContain("claude-code");
    expect(merges[2]?.entry.args).toContain("codex");
    expect(result.warnings).toContainEqual(
      expect.objectContaining({ code: "mcp-tools-unrestricted", cli: "claude-code" }),
    );
    // No step runs an upstream installer, a package runner or a wrapper: an archive may contain
    // an installer file, which is acquired as a member and never run.
    expect(result.plan.some((step) => step.op === "upstream-installer")).toBe(false);
    const runs = result.plan.flatMap((step) => {
      const entry = (step as { entry?: Record<string, unknown> }).entry;
      const argv = (step as { argv?: string[] }).argv ?? [];
      return [
        String(entry?.command ?? ""),
        ...((entry?.args as string[] | undefined) ?? []),
        ...argv,
      ];
    });
    for (const forbidden of [
      "install",
      "uninstall",
      "setup",
      "install.sh",
      "install.ps1",
      "serena-hooks",
      "uvx",
      "npx",
    ])
      expect(runs).not.toContain(forbidden);
  });

  it("carries no secret in any server setting", () => {
    for (const item of contents().flatMap((entry) => entry.items)) {
      const inputs = Object.values(item.requirements?.inputs ?? {});
      expect(inputs.filter((input) => input.isSecret)).toEqual([]);
      for (const name of Object.keys((item.env as Record<string, string> | undefined) ?? {}))
        expect(name).not.toMatch(/key|token|secret|password/i);
    }
  });

  it("plans codebase-memory-mcp alone on its qualified cell as ok", () => {
    const result = planned(
      planInstall(["cbm.ai-setup.codebase-memory-mcp"], [content("cbm")], [profile("codex")], {
        scope: "user",
        data: DATA,
        cell: "linux-x64",
        qualifications: records,
      }),
    );
    expect(result.status).toBe("ok");
    const other = planned(
      planInstall(["cbm.ai-setup.codebase-memory-mcp"], [content("cbm")], [profile("codex")], {
        scope: "user",
        data: DATA,
        cell: "darwin-x64",
        qualifications: records,
      }),
    );
    expect(other.unavailable).toEqual([
      expect.objectContaining({ reason: "not-qualified", cause: "unknown" }),
      expect.objectContaining({
        item: "cbm.mcp.codebase-memory-mcp",
        cli: "codex",
        reason: "no-qualification",
      }),
    ]);
    // No MCP entry names the program the plan does not acquire.
    expect(other.plan.some((step) => step.op === "merge")).toBe(false);
  });
});

describe("the January 2027 Mac arm64 qualifications", () => {
  const run = "ccd122ade15d5c29bef06150c9127891363850ff3282a4cb7bacdecee6d6ea1c";
  const combination = "af4085aeff4152bff1bf1fd9609b1b21c433434e534bb581e4954e6c6a186842";
  const members = {
    "cbm.ai-setup.codebase-memory-mcp":
      "767a78780f5514415ec8efb4b0738c346749db6f9ffb29c51cc9dd2002247d4b",
    "crg.ai-setup.code-review-graph":
      "e34fb75b3db09c036e9c2d8c1e5b791dcaab14e641604bd82141929dd5645f87",
    "serena.ai-setup.serena": "a5e7eb42dc4326693c71c9e8047a31795836871d3a7a60e1aa4cc4a5bc943161",
  };
  const trio = { ...REPORT.recipes[0], data: DATA };
  const planTrio = (cell: "darwin-arm64" | "darwin-x64", supplied: Qualification[] = records) =>
    planned(
      planRecipe(
        trio,
        contents(),
        [profile("claude-code"), profile("codex")],
        {},
        {
          scope: "project",
          source: SOURCE,
          cell,
          qualifications: supplied,
        },
      ),
    );

  it("links the three tools and their combination to the exact configured-fixture run", () => {
    const text = readFileSync(join(root, "validation/native", `${run}.json`), "utf8");
    expect(sha(text)).toBe(run);
    const facts = JSON.parse(text);
    expect(facts).toMatchObject({
      target: "darwin-arm64",
      offline: true,
      outcome: {
        cbm: { status: "passed", repeat: true },
        crg: { status: "passed", repeat: true },
        serena: { status: "passed", repeat: true },
      },
    });
    const recorded = qualifications.filter((entry) => entry.qualification.result.run === run);
    expect(recorded.map((entry) => entry.sha256).sort()).toEqual(
      [...Object.values(members), combination].sort(),
    );
    for (const { qualification } of recorded) {
      if (!("aiSetup" in qualification.subject)) continue;
      const [framework = ""] = qualification.subject.aiSetup.split(".");
      const observation = `${JSON.stringify(sortKeys(qualification.observed), null, 2)}\n`;
      expect(sha(observation), framework).toBe(facts.observations[framework]);
    }
  });

  it.each(["claude-code", "codex"])("plans each recorded tool for %s", (cli) => {
    for (const [item, digest] of Object.entries(members)) {
      const result = planned(
        planInstall([item], contents(), [profile(cli)], {
          scope: "project",
          data: DATA,
          cell: "darwin-arm64",
          qualifications: records,
        }),
      );
      expect(result.status, item).toBe("ok");
      expect(result.plan.filter((step) => step.op === "acquire")).toEqual([
        expect.objectContaining({ aiSetup: item, cell: "darwin-arm64", qualification: digest }),
      ]);
      expect(result.plan).toContainEqual(
        expect.objectContaining({ op: "merge", root: "project", clis: [cli] }),
      );
    }
  });

  it("plans the trio against exactly the members named by its Mac qualification", () => {
    const result = planTrio("darwin-arm64");
    expect(result.status).toBe("ok");
    expect(trio.qualifications["darwin-arm64"]).toBe(combination);
    expect(
      result.plan
        .filter((step) => step.op === "acquire")
        .map((step) => [step.aiSetup, step.qualification])
        .sort(),
    ).toEqual(Object.entries(members));
    expect(result.plan.filter((step) => step.op === "merge")).toHaveLength(6);
  });

  it("requires the Mac combination record even when all three members are supplied", () => {
    const result = planTrio(
      "darwin-arm64",
      records.filter((entry) => !("recipe" in entry.subject && entry.result.run === run)),
    );
    expect(result.status).toBe("incomplete");
    expect(result.unavailable).toContainEqual(
      expect.objectContaining({
        recipe: "code-intelligence-trio",
        cell: "darwin-arm64",
        reason: "no-qualification",
      }),
    );
  });

  it("cannot use the arm64 records for the same trio on macOS x64", () => {
    const result = planTrio("darwin-x64");
    expect(result.status).toBe("incomplete");
    expect(result.unavailable).toContainEqual(
      expect.objectContaining({
        recipe: "code-intelligence-trio",
        cell: "darwin-x64",
        reason: "no-qualification",
      }),
    );
    expect(result.plan.filter((step) => step.op === "merge" || step.op === "acquire")).toEqual([]);
  });
});
