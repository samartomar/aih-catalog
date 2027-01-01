# Contributing

Start with [AGENTS.md](AGENTS.md) for repository boundaries. Accepted
bugs and enhancements use the owning Catalog issue; link the pull request and the verified
outcome there. Keep private planning and reproductions out of public text.

## Setup and checks

Use Node 26.12.1 or a later 26.x. Install with `npm ci --ignore-scripts`, then run
`npm run verify` before requesting review. It builds `dist/catalog`, checks that the embedded
tool profiles match `profiles/`, typechecks, lints, runs every test once and checks that
workflow actions are pinned. CI runs the same command, then `npm audit --audit-level=high`,
`npm audit signatures` and `git diff --check`.

Dependency install scripts never run. `--ignore-scripts` on every documented install skips
them, and the repository's `.npmrc` sets `strict-allow-scripts=true`, so an install without
the flag (npm 11.20, bundled with Node 26.12.1) fails on any dependency install script that
`allowScripts` in `package.json` does not list. Every locked package with an install script
is listed there as denied (`false`), and a test keeps that list equal to the lockfile's. An
older npm would ignore that setting, so `engines.npm` requires 11.20 and `.npmrc` sets
`engine-strict=true`: such an install stops instead. The
package's own lifecycle scripts do run: `prepack` builds `dist/catalog` before `npm pack`, and
`prepublishOnly` refuses publication. A project-wide `ignore-scripts=true` would silently skip
both, so it is not used.

Catalog pins `@aihq/scan@0.1.0` from the public npm registry. The lockfile and package test
record the release's registry integrity. Only `@aihq/scan/contracts` may be imported.

## Tests

`npm test` runs `vitest.config.ts`: every `tests/**/*.test.ts`. Each run, including a
single file, first builds `dist/catalog` from the current source (`tests/build-dist.ts`), so a
fresh `npm ci --ignore-scripts` needs no separate build. While working on one behaviour, run
only its file, for example `npx vitest run tests/catalog/own-folder.test.ts`.

- Tests call the public functions of `src/catalog` against disposable folders, local Git
  repositories and a local npm registry. They never mock internal modules and never use the
  network. The fetching tests need `git` and `npm` on `PATH`.
- `tests/catalog/contracts.test.ts` checks the published schemas, fixtures and profiles, and
  that every committed content file, qualification and drafted recipe conforms.
- `tests/catalog/package.test.ts` checks the five exports, the dependency on Scan and the
  packed file list of the build, the repository npm configuration, and that nothing of the
  earlier release model remains.
- Tests over committed data use the pinned upstream files in `tests/fixtures/`, whose Git blob
  ids are checked against the upstream trees.
- `tests/publication-guard.test.ts`, `tests/self-hosting` and `tests/bootstrap` check the
  publication refusal, the repository instructions and the optional helper tooling.

Write tests first, one behaviour at a time, against the public entry points.

### The packed public consumer

`npm run check:consumer` builds and packs this checkout with `npm pack`, installs the exact
tarball into a disposable consumer with a fresh npm cache, and replays the fifteen acceptance
journeys and the consumer regressions through the five exports (`tools/check-consumer.mjs`,
scenarios in `tools/consumer/`). The install resolves Scan from Catalog's dependency on the
public npm registry. Its inputs come through the package's own `fetchSource` from this
repository's Git history at the packed commit, so commit first. The journeys run under Node's
permission model with no child process, worker or network. The browser-safe entry points load without any
Node built-in. It takes a few seconds and CI runs it after `npm run verify`.

Each row is `passed`, `failed`, `open` (a recorded gap against the journey's expected
result, with its reason) or `pending` (proof the replay cannot give, such as a real
qualification). Each check has one of the same statuses except `pending`. An open check gives
its reason and is never recorded as passed. Every row names its basis: a fixture, the public
npm registry, committed candidate data or, with `-- --network`, the real upstream bytes at
their pins.
That option re-derives the inventory's Scan keys for items, editions, bundles and plugin
folders with the actual files and Git modes. The codebase-memory-mcp source exceeds the
whole-source limit, so this check reads its referenced blobs through the AI setup port's
partial Git reader.
`-- --write` records the results for a clean checkout in
[validation/packed-consumer.json](validation/packed-consumer.json),
identified by source commit, Catalog tarball sha256 and Scan registry integrity. None of these
results shows native client support, a real qualification or accepted production data.

## Formats, schemas and profiles

A format change updates its reader, its schema in `src/catalog/internal/schemas.ts`, its two
fixtures in `src/catalog/internal/fixtures.ts` and [CONTRACTS.md](CONTRACTS.md) together.
Tool profiles live in `profiles/<id>.json` as canonical JSON. After changing one, run
`npm run generate:profiles` to refresh the copy `/contracts` embeds, and increase the
profile's `version` when its rendered output changes.

## Data and the port report

Framework content, AI setups and qualifications live under `data/`. The port tools rebuild
them from exact upstream pins with `fetchSource` (network, no hooks, no lifecycle scripts, no
checkout), and `-- --check` compares instead of writing:

| Command | Writes |
| --- | --- |
| `npm run port:maintained` | `data/{ecc,superpowers,extensions,project-basics}`, `port-report/maintained.json` |
| `npm run port:remaining` | The remaining and inspected collections under `data/`, plus `port-report/remaining.json` |
| `npm run port:ai-setup` | `data/{crg,cbm,serena}`, `data/qualifications/`, `port-report/ai-setup.json` |
| `npm run port:report` | `port-report/report.json`, from the three section reports, current data and the refresh baseline in local Git history (offline) |

The remaining report records each inspected offering's source, licence, selectable
paths, route, prerequisites and omissions. The aggregate refresh records changed,
added and removed identities and counts reused entries by collection. The coverage
report supplies the matching Scan results for a particular data commit.

For the OpenSpec items route, `openspec init --tools none` prepares the project
directories and leaves client skill placement to the Catalog plan.

Each section report carries the earlier Catalog items it disposes, so the tools check against
it. A new qualification is a new `data/qualifications/<sha256>.json` referenced by its AI
setup item, with the status its recorded run gave; it never needs a package release. Never
commit upstream bytes whose licence forbids redistribution: record their identity and mark
the item `fetch: "upstream"`.

For a new native run, store its public-safe run record as `validation/native/<sha256>.json`
and the array of observed qualifications as `tools/lib/native-qualifications/<sha256>.json`.
Use the run record's exact byte digest for both filenames and each qualification's `result.run`.
`port:ai-setup` checks those links, preserves historical records and generates the data references
and combination recipe. Retain the run's scope, including auxiliary prerequisites and any
caller-supplied wheels. Direct MCP use on a configured fixture and clean plan installation are
separate checks. See [the platform evidence](docs/TRANSITION.md#still-open) for the recorded runs.

An MCP package the upstream leaves unpinned gets the exact version the previous Catalog
release reviewed for the same package. Its entry in `port-report/maintained.json` records
that in `pinBasis` (`previous-release-review`, or `upstream` where the upstream names the
version) and the version in `pinnedVersion`. An entry whose package npm marks deprecated is
dropped (`mcp-package-deprecated`) with the registry's message; no other package or hosted
server takes its place.

## Commits and pull requests

Keep commits focused, with conventional messages. Every pull request carries exactly one
`semver:` label ([VERSIONING.md](VERSIONING.md)). Publication is refused
([RELEASING.md](RELEASING.md)).
