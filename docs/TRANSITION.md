# Catalog transition

Catalog 0.1.0 replaces the earlier release model with a small library that reads a source,
identifies its items, checks them and returns a deterministic installation plan. The earlier
model was removed outright, not kept alongside: no old format, reader, export or compatibility
path remains. This page records what replaced what and what is still open.

## What replaced the release model

| Earlier | Now |
| --- | --- |
| Release documents per framework, with client-specific item copies | One content document per framework under `data/`, one item per piece of content, upstream editions per client |
| Sets, per-client recipe maps and `itemSha256` identity | Recipes as Git plugins with one route per client; `contentSha256`, `behaviourSha256` and Scan's `scanKey` |
| Producer declarations, inventories, release-content and package-support documents | `findItems` and `buildContent` over any source; `checkContent` re-derives every recorded fact |
| Release readers, selection resolvers and installed-release readers | `readContent`, `planInstall`, `planRecipe` and `renderStep` |
| Qualification receipts and per-tool workbench folders | `ai-setup` items and qualification records by sha256 under `data/` |
| Content bundled in the npm package | Data read from Git at a pinned commit; the package carries code, five schemas, nine tool profiles and limits |
| 131 package exports, including copies of other packages' schemas and 74 fixture files | Five entry points; five schemas and ten fixtures in `/contracts` |
| The `aih-supported` CLI | None. Catalog plans; an installer carries out the plan |

Registry versions 0.1.3 and 0.2.0 carried the earlier model. They are not compatible with
0.1.0 and are not maintained.

## Earlier content

Every item of the last measured release (777 items across ECC, Superpowers, Extensions and
project-basics) has exactly one disposition in the port report: mapped to an item, kept as an
upstream edition, a source notice or the runtime bundle, or dropped with its reason. The items
of older release documents (Anthropic, web-artifacts, the guide, the project context and three
single-item documents) are disposed the same way. [The port report](../port-report/report.json)
reconciles the three section reports with the committed data and lists the known limits.

## Checks kept, adapted and retired

| Earlier check | Now |
| --- | --- |
| Strict JSON, canonical bytes, bounded input, frozen results | Adapted: every format is admitted as strict JSON within published limits (qualifications only as canonical bytes), and identified by its canonical form (`tests/catalog/refusals.test.ts`). |
| Safe relative paths, link and special-file refusal, sha256 and changed-byte refusal | Adapted into `readLocalSource`, `fetchSource`, `checkContent` and `renderStep`. |
| Source-link parsing and hookless pinned fetching | Adapted into `parseSourceLink` and `fetchSource`, tested with local Git repositories and a local npm registry. |
| Package identity, packed contents and publication refusal | Kept: `tests/catalog/package.test.ts` and `tests/publication-guard.test.ts`. |
| Repository instructions and helper tooling | Kept: `tests/self-hosting`, `tests/bootstrap`. |
| Workflow action pins, dependency audit, whitespace | Kept in `npm run verify` and CI. |
| Release, inventory, set, index, declaration, package-support and baseline formats and their generation; restructuring; SPDX data; pinned Scan fixtures; donor packed-consumer suites; signing, promotion and lock checks | Retired and removed with the formats they tested. |

## Still open

- **Packed consumer validation.** `npm run check:consumer` replays the fifteen acceptance
  journeys and the consumer regressions against the exact packed tarball in a disposable
  outside consumer, importing only the public exports;
  [the recorded results](../validation/packed-consumer.json) name the tarball's sha256 and
  source commit. Serena's per-client launch selects context files already packaged in its
  qualified upstream wheel. Journey 12's complete first-time installation proof remains pending.
- **Native use.** Planned layouts are not yet checked in the real clients, and plugin presence
  checks stay `none` until a reliable check exists.
- **Qualifications.** codebase-memory-mcp 0.12.1, code-review-graph 2.3.9 and Serena 2.1.0,
  and their combination, are qualified for direct MCP use on a configured Python fixture on
  Linux x64, Linux arm64, macOS arm64 and Windows x64. Windows arm64 has a separate
  codebase-memory-mcp qualification. The Linux x64 run exercised Serena's `ide` context.
  The Linux arm64, macOS arm64 and Windows x64 runs installed hash-locked wheels offline
  and repeated the fixture queries with all three sessions open. Every trio run used a separately
  prepared Python language server for Serena.
  [Linux x64 run](../validation/native/0d38c22cf7e89a5768d6bc2527288e116c1f73ef34dad428d34f3484ac0f83b4.json)
  · [Linux arm64 run](../validation/native/744341792510b7c9f0280d69c679f9d3881161d287ce2d29199823d6d1e7d0b8.json)
  · [macOS arm64 run](../validation/native/ccd122ade15d5c29bef06150c9127891363850ff3282a4cb7bacdecee6d6ea1c.json)
  · [Windows x64 run](../validation/native/1e4fcc0cad6807f223f909b5e868a1120c18df6a1c8124a71c4d0c808fffec71.json)
  · [Windows arm64 run](../validation/native/983f3975563d207cfef985f906ef0172608da30211d43b898c80f528e655d2c4.json)

  The Linux and Mac source-built wheels and the Windows x64 `proxy-tools` wheel require
  exact bytes supplied by the installer caller. Serena's auxiliary runtime needs separate
  preparation. The Windows x64 run identifies its installed Python executable and DLL.
  Artifact transport, clean first-time installation and named-client loading remain pending.
- **Data admission.** Port and packed-consumer checks do not verify production scan admission;
  the data-commit gate requires separate matching trusted-evidence verification. Recipes are
  published once they name the admitted data commit.
  Extensions has no base recipe until its package declares its per-client routes.
- **Publication.** The package refuses publication ([RELEASING.md](../RELEASING.md)).
