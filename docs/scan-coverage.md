# Catalog Scan coverage

**983 of 1,112 Catalog versions with complete inspection · 129 with partial inspection only · 0 awaiting a published scan**

This snapshot covers 995 items across 20 families, including client editions, runtime bundles and plugin folders. See the [sources and refresh instructions](#sources-and-refresh).

- **Published scans** show the scan's risk rating and whether inspection was complete or partial for its selected tools. Static scans use file-based checks. AI scans also use a model. The installation decision stays with you or your organization.
- **No published scan yet** means this snapshot found no public report for that version.
- **See qualifications** points to platform-specific evidence for an AI setup with no Scan key.

## Families

Category is the primary purpose assigned by the family’s author. Type describes each item. The CSV records category IDs or Uncategorized when the family omits a category.

Items and editions that share the same files, paths and modes count as one version. The overall row counts versions shared across families once. A version counts as complete when any scan shown for it is complete. Partial only means all scans shown for that version are partial.

| Family | Category | Items | Versions | Complete | Partial only | Pending | AI setups with qualifications |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **All families** | — | 995 | 1,112 | 983 | 129 | 0 | 3 |
| [Anthropic skills](#family-anthropic) | Domain skills | 18 | 24 | 17 | 7 | 0 | 0 |
| [Archify](#family-archify) | Domain skills | 2 | 2 | 0 | 2 | 0 | 0 |
| [codebase-memory-mcp](#family-cbm) | AI setup | 2 | 1 | 1 | 0 | 0 | 1 |
| [Context7](#family-context7) | AI setup | 2 | 2 | 2 | 0 | 0 | 0 |
| [code-review-graph](#family-crg) | AI setup | 10 | 9 | 9 | 0 | 0 | 1 |
| [ECC](#family-ecc) | Workflow framework | 698 | 775 | 746 | 29 | 0 | 0 |
| [Elephant-Goldfish Model](#family-egm) | Workflow framework | 19 | 22 | 21 | 1 | 0 | 0 |
| [AIH Extensions](#family-extensions) | Workflow framework | 67 | 68 | 61 | 7 | 0 | 0 |
| [gstack](#family-gstack) | Workflow framework | 64 | 64 | 6 | 58 | 0 | 0 |
| [AIH Guide](#family-guide) | Guidance | 2 | 4 | 4 | 0 | 0 | 0 |
| [HyperFrames](#family-hyperframes) | Domain skills | 9 | 9 | 3 | 6 | 0 | 0 |
| [I Have ADHD](#family-i-have-adhd) | Domain skills | 1 | 1 | 1 | 0 | 0 | 0 |
| [Impeccable](#family-impeccable) | Domain skills | 1 | 8 | 0 | 8 | 0 | 0 |
| [Google Chrome Modern Web Guidance](#family-modern-web-guidance) | Guidance | 2 | 2 | 0 | 2 | 0 | 0 |
| [OpenSpec](#family-openspec) | Workflow framework | 13 | 13 | 13 | 0 | 0 | 0 |
| [Project basics](#family-project-basics) | Guidance | 3 | 3 | 3 | 0 | 0 | 0 |
| [pstack](#family-pstack) | Workflow framework | 62 | 85 | 82 | 3 | 0 | 0 |
| [Serena](#family-serena) | AI setup | 2 | 1 | 1 | 0 | 0 | 1 |
| [Superpowers](#family-superpowers) | Workflow framework | 17 | 18 | 12 | 6 | 0 | 0 |
| [Web artifacts](#family-web-artifacts) | Domain skills | 1 | 1 | 1 | 0 | 0 | 0 |

## Look up an item or edition

Choose a family and search for the item's name. Each date links to the release for the latest scan of that type. To find the summary and findings, use the [exact Catalog and Scan identifiers](scan-coverage.csv) and look up the Scan key in the release's `index.json`. The entry gives the archive name and the summary's path inside it.

<a name="family-anthropic"></a>

### Anthropic skills

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| academy-guide | Domain skills | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| algorithmic-art | Domain skills | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| brand-guidelines | Domain skills | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| canvas-design | Domain skills | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| discernment-nudge | Domain skills | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| doc-coauthoring · upstream-only | Domain skills | Skill | Static · SAFE · Complete ([Nov 26, 2026][release-5]) |
| docx | Domain skills | Skill | Static · DO NOT INSTALL · Complete ([Nov 27, 2026][release-6]) |
| frontend-design | Domain skills | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| internal-comms | Domain skills | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| mcp-builder | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| pdf | Domain skills | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| pptx | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| skill-creator | Domain skills | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1]) |
| slack-gif-creator | Domain skills | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| theme-factory | Domain skills | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| web-artifacts-builder | Domain skills | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| webapp-testing | Domain skills | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · DO NOT INSTALL · Complete ([Nov 25, 2026][release-2]) |
| xlsx | Domain skills | Skill | Static · CAUTION · Complete ([Nov 27, 2026][release-6]) |
| academy-guide | Domain skills | Plugin | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| academy-guide | Domain skills | Full plugin folder | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| claude-api | Domain skills | Plugin | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| claude-api | Domain skills | Full plugin folder | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| discernment-nudge | Domain skills | Plugin | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| discernment-nudge | Domain skills | Full plugin folder | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| document-skills | Domain skills | Plugin | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| document-skills | Domain skills | Full plugin folder | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| example-skills | Domain skills | Plugin | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| example-skills | Domain skills | Full plugin folder | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |

<a name="family-archify"></a>

### Archify

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| archify | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Dec 30, 2026][release-13]) |
| archify-pr | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |

<a name="family-cbm"></a>

### codebase-memory-mcp

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| codebase-memory-mcp | AI setup | AI setup | [See qualifications](../README.md#data) |
| codebase-memory-mcp | AI setup | MCP server | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |

<a name="family-context7"></a>

### Context7

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| context7 | AI setup | MCP server | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |
| context7-mcp | AI setup | Skill | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |

<a name="family-crg"></a>

### code-review-graph

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| code-review-graph | AI setup | AI setup | [See qualifications](../README.md#data) |
| code-review-graph | AI setup | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| code-review-graph | AI setup | MCP server | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |
| build-graph | AI setup | Skill | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |
| debug-issue | AI setup | Skill | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |
| explore-codebase | AI setup | Skill | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |
| refactor-safely | AI setup | Skill | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |
| review-changes | AI setup | Skill | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |
| review-delta | AI setup | Skill | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |
| review-pr | AI setup | Skill | Static · SAFE · Complete ([Nov 28, 2026][release-8]) |

<a name="family-ecc"></a>

### ECC

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| a11y-architect | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| agent-evaluator | Workflow framework | Agent | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| architect | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| architect | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| bengali-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| build-error-resolver | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| build-error-resolver | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| chief-of-staff | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| chief-of-staff | Workflow framework | Kiro edition | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| code-architect | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| code-explorer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| code-reviewer | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| code-reviewer | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| code-simplifier | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| comment-analyzer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| commit-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| conversation-analyzer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-build-resolver | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-build-resolver | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| csharp-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| dart-build-resolver | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| database-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| database-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| django-build-resolver | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| django-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| django-reviewer | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| doc-updater | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| doc-updater | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| docs-lookup | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| e2e-runner | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| e2e-runner | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| fastapi-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| flutter-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| fsharp-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| fsharp-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| gan-evaluator | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| gan-generator | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| gan-planner | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| gdscript-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| go-build-resolver | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| go-build-resolver | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| go-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| go-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| harmonyos-app-resolver | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| harness-optimizer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| harness-optimizer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| healthcare-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| homelab-architect | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| java-build-resolver | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| java-build-resolver | Workflow framework | Kiro edition | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · DO NOT INSTALL · Complete ([Nov 25, 2026][release-2]) |
| java-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| java-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-build-resolver | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| kotlin-build-resolver | Workflow framework | Kiro edition | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · DO NOT INSTALL · Complete ([Nov 25, 2026][release-2]) |
| kotlin-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| loop-operator | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| loop-operator | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| marketing-agent | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| mle-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| mle-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| network-architect | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| network-config-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| network-troubleshooter | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| opensource-forker | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| opensource-packager | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| opensource-sanitizer | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| performance-optimizer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| performance-optimizer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| php-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| planner | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| planner | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| pr-test-analyzer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| python-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| python-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| pytorch-build-resolver | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| pytorch-build-resolver | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rag-pipeline-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| react-build-resolver | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| react-build-resolver | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| react-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| react-reviewer | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| refactor-cleaner | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| refactor-cleaner | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ruby-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| rust-build-resolver | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-build-resolver | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| seo-specialist | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| silent-failure-hunter | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| spec-miner | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| swift-build-resolver | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| swift-reviewer | Workflow framework | Agent | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| swift-reviewer | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| tdd-guide | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| tdd-guide | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| type-design-analyzer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| typescript-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| typescript-reviewer | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| vue-reviewer | Workflow framework | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| auto-format | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| auto-format | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| code-review-on-write | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| code-review-on-write | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| console-log-check | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| console-log-check | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| doc-file-warning | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| doc-file-warning | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| extract-patterns | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| extract-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| git-push-review | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| git-push-review | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| post-dispatcher-async | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| post-dispatcher-async | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| post-dispatcher-sync | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| post-dispatcher-sync | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| post-mcp-health-check | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| post-mcp-health-check | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| post-skill-track | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| post-skill-track | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-bash-dispatcher | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-bash-dispatcher | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-compact | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-compact | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-config-protection | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-config-protection | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-edit-write-gateguard-fact-force | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-edit-write-gateguard-fact-force | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-edit-write-suggest-compact | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-edit-write-suggest-compact | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-governance-capture | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-governance-capture | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-hookify-runtime | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-hookify-runtime | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-mcp-health-check | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-mcp-health-check | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-observe-continuous-learning | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-observe-continuous-learning | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-powershell-gateguard-fact-force | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-powershell-gateguard-fact-force | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-write-doc-file-warning | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pre-write-doc-file-warning | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| prompt-hookify-runtime | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| prompt-hookify-runtime | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| python-lint-on-edit | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| python-lint-on-edit | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| quality-gate | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| quality-gate | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-check-on-edit | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-check-on-edit | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security-check-on-create | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security-check-on-create | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| session-end-marker | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| session-end-marker | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| session-start | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| session-start | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| session-start | Workflow framework | Codex edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| session-start-plan-canvas-sessions | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| session-start-plan-canvas-sessions | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| session-summary | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| session-summary | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| stop-check-console-log | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-check-console-log | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-cost-tracker | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-cost-tracker | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-desktop-notify | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-desktop-notify | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-evaluate-session | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-evaluate-session | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-format-typecheck | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-format-typecheck | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-hookify-runtime | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-hookify-runtime | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-plan-canvas-pending | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-plan-canvas-pending | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-session-end | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| stop-session-end | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| tdd-reminder | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| tdd-reminder | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| typecheck-on-edit | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| typecheck-on-edit | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| user-prompt-context-gate | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| user-prompt-context-gate | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| arcmira | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| browser-use | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| clickhouse | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cloudflare-docs | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cloudflare-observability | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cloudflare-workers-bindings | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cloudflare-workers-builds | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| codescene | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| confluence | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| context7 | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| deja-vu | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| devfleet | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| exa-web-search | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| fal-ai | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| filesystem | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| firecrawl | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| jira | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| laraplugins | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| magic | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| memory | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| memxus | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| mnemosyne-os | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| omega-memory | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| parallel-search | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| playwright | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| sequential-thinking | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| supabase | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| vercel | Workflow framework | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · angular | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| hooks · angular | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · angular | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · angular | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · angular | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · arkts | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · arkts | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| patterns · arkts | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| security · arkts | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · arkts | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| agents | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| code-review | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| coding-style · common | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| development-workflow · common | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| git-workflow · common | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| hooks · common | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| patterns · common | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| performance · common | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| security · common | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · common | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · cpp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · cpp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| patterns · cpp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · cpp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · cpp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · csharp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · csharp | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · csharp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · csharp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · csharp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| coding-style · dart | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · dart | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · dart | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · dart | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| testing · dart | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · fsharp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · fsharp | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · fsharp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · fsharp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · fsharp | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · golang | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · golang | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · golang | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · golang | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · golang | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · java | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · java | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · java | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · java | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · java | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · kotlin | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · kotlin | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · kotlin | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · kotlin | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · kotlin | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · nuxt | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · nuxt | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| patterns · nuxt | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · nuxt | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · nuxt | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · perl | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · perl | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · perl | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · perl | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · perl | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · php | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · php | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · php | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · php | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · php | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · python | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| fastapi | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · python | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · python | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · python | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · python | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| accessibility | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · react-native | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · react-native | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| patterns · react-native | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| performance · react-native | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| production-readiness | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · react-native | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · react-native | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · react | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| hooks · react | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| patterns · react | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · react | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| testing · react | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · ruby | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · ruby | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| patterns · ruby | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · ruby | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| testing · ruby | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · rust | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · rust | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · rust | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · rust | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · rust | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · steering | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| coding-style · steering | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| cpp-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| dev-mode | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| dev-mode | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| development-workflow · steering | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| development-workflow · steering | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| git-workflow · steering | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| git-workflow · steering | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| golang-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| golang-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| java-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| java-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| lessons-learned | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| lessons-learned | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| patterns · steering | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| patterns · steering | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| performance · steering | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| performance · steering | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| php-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| php-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| python-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| python-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| research-mode | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| research-mode | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| review-mode | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| review-mode | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ruby-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ruby-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · steering | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| security · steering | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| swift-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| swift-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · steering | Workflow framework | Rule | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| testing · steering | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| typescript-patterns | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| typescript-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| typescript-security | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| typescript-security | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| coding-style · swift | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · swift | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · swift | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · swift | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · swift | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · typescript | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| hooks · typescript | Workflow framework | Rule | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| patterns · typescript | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · typescript | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · typescript | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · vue | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · vue | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| patterns · vue | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · vue | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · vue | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-style · web | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| design-quality | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hooks · web | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| patterns · web | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| performance · web | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security · web | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| testing · web | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| accessibility | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| agent-architecture-audit | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| agent-eval | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| agent-harness-construction | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| agent-introspection-debugging | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| agent-payment-x402 | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| agent-runtime-gateway-smoke-test | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| agent-security-hardening | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| agent-self-evaluation | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| agent-sort | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| agentic-engineering | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| agentic-engineering | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| agentic-os | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| ai-first-engineering | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ai-regression-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| android-clean-architecture | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| angular-developer | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1]) |
| api-connector-builder | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| api-design | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| api-design | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| architecture-decision-records | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| article-writing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| aside | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| astra-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| auto-update | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| automation-audit-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| autonomous-agent-harness | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| autonomous-loops | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| autonomous-loops | Workflow framework | Kiro edition | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| backend-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| backend-patterns | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| benchmark | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| benchmark-methodology | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| benchmark-optimization-loop | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| bengali-nlp | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| blender-motion-state-inspection | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| blueprint | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| brand-discovery | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| brand-voice | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| brownfield-retrospective | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| browser-qa | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| build-fix | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| bun-runtime | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| canary-watch | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| carrier-relationship-management · upstream-only | Workflow framework | Skill | Static · SAFE · Complete ([Nov 26, 2026][release-5]) |
| change-impact | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| checkpoint | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cisco-ios-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ck | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| click-path-audit | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| clickhouse-io | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| code-review | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| code-tour | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| codebase-onboarding | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| codehealth-mcp | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-standards | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| coding-standards | Workflow framework | Kiro edition | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| competitive-platform-analysis | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| competitive-report-structure | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| compose-multiplatform-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| config-gc | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| config-health | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| configure-ecc | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| connections-optimizer | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| content-engine | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| content-hash-cache-pattern | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| content-hash-cache-pattern | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| context-and-decisions | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| context-budget | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| continuous-agent-loop | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| continuous-learning | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| continuous-learning-v2 | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| contract-first | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| conventional-commit-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| cost-aware-llm-pipeline | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cost-report | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| cost-tracking | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| council | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| council-multi-model | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| counterparty-channel-discipline | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| cpp-build | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| cpp-coding-standards | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-coding-standards | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-test | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| cpp-testing | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| crosspost | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| csharp-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| customer-billing-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| customs-trade-compliance · upstream-only | Workflow framework | Skill | Static · SAFE · Complete ([Nov 26, 2026][release-5]) |
| dart-flutter-patterns | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| dashboard-builder | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| data-scraper-agent | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| data-throughput-accelerator | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| database-migrations | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| database-migrations | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| deep-research | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| deep-research | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| deepseek-harness-setup | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| defi-amm-security | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| delivery-gate | Workflow framework | Skill | Static · DO NOT INSTALL · Complete ([Nov 27, 2026][release-4]) |
| deployment-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| deployment-patterns | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| design-system | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| dev-team | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| devfleet | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| django-celery | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| django-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| django-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| django-security | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| django-security | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| django-tdd | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| django-verification | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| dmux-workflows | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| docker-patterns | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| docker-patterns | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| docs-governance | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| documentation-lookup | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| dotnet-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| dynamic-workflow-mode | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| e2e-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| e2e-testing | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ecc-contribution-review | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| ecc-guide | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| ecc-recipes | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| ecc-tools-cost-audit | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| email-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| energy-procurement · upstream-only | Workflow framework | Skill | Static · SAFE · Complete ([Nov 26, 2026][release-5]) |
| enterprise-agent-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| epic-claim | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| epic-decompose | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| epic-publish | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| epic-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| epic-sync | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| epic-unblock | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| epic-validate | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| error-handling | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| esign-field-placement | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| eval-harness | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| evm-token-decimals | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| evolve | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| exa-search | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| fal-ai-media | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| fastapi-patterns | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| fastapi-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| fastapi-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| feature-dev | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| finance-billing-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| flox-environments | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| flutter-build | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| flutter-dart-code-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| flutter-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| flutter-test | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| foundation-models-on-device | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| frontend-a11y | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| frontend-design-direction | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| frontend-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| frontend-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| frontend-slides | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| fsharp-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| gan-build | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| gan-design | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| gan-style-harness | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · DO NOT INSTALL · Complete ([Nov 25, 2026][release-2]) |
| gateguard | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| generating-python-installer | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| git-workflow | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| github-ops | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| go-build | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| go-review | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| go-test | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| godot-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| godot-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| golang-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| golang-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| golang-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| golang-testing | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| google-workspace-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| gradle-build | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| growth-log | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| harness-audit | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| healthcare-cdss-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| healthcare-emr-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| healthcare-eval-harness | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| healthcare-phi-compliance | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| hermes-imports | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hexagonal-architecture | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| hipaa-compliance | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| homelab-network-readiness | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| homelab-network-setup | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| homelab-pihole-dns | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · DO NOT INSTALL · Complete ([Nov 25, 2026][release-2]) |
| homelab-vlan-segmentation | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| homelab-wireguard-vpn | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1]) |
| hookify | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| hookify-configure | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| hookify-help | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| hookify-list | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| hookify-rules | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| i18n-sync | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| inherit-legacy-style | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| instinct-export | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| instinct-import | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| instinct-status | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| intent-driven-development | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| inventory-demand-planning · upstream-only | Workflow framework | Skill | Static · CAUTION · Complete ([Nov 26, 2026][release-5]) |
| investor-materials | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| investor-outreach | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ios-icon-gen | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| issue-review | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| iterative-retrieval | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ito-baskets | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1]) |
| ito-compute | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ito-inference | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ito-training | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| java-coding-standards | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| java-coding-standards | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| jira | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| jira-integration | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| jpa-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| jpa-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| knowledge-ops | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-build | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-coroutines-flows | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-exposed-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-ktor-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-test | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kotlin-testing | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| kubernetes-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| laravel-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| laravel-plugin-discovery | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| laravel-security | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| laravel-tdd | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| laravel-verification | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| latency-critical-systems | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| lead-intelligence | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| leanrea | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| learn | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| learn-eval | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| liquid-glass-design | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| living-docs-governance | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| llm-trading-agent-security | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| logistics-exception-management · upstream-only | Workflow framework | Skill | Static · SAFE · Complete ([Nov 26, 2026][release-5]) |
| loop-design-check | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| loop-start | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| loop-status | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| mailtrap-email-integration | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| make-interfaces-feel-better | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| manim-video | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| market-research | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| marketing-campaign | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| master-agreement-generator | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| mcp-dependency-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| mcp-server-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| messages-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ml-adoption-playbook | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| mle-workflow | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| mle-workflow | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| model-route | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| module-governance | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| module-regression | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| motion-advanced | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| motion-foundations | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| motion-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| multi-backend | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| multi-execute | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| multi-frontend | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| multi-plan | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| multi-workflow | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| mybatis-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| mysql-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| nanoclaw-repl | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| nasiko-control-plane | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| nestjs-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| nestjs-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| netmiko-ssh-automation | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| network-bgp-diagnostics | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| network-config-validation | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| network-interface-health | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| nextjs-turbopack | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| nextjs-turbopack | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| nodejs-keccak256 | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| nutrient-document-processing | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| nuxt4-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| openclaw-persona-forge | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| opensource-pipeline | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| operator-approval-loop | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| orch-add-feature | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| orch-build-mvp | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| orch-change-feature | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| orch-fix-defect | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| orch-pipeline | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| orch-refine-code | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| orch-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| osint-investigation | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| parallel-execution-optimizer | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| perl-patterns | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| perl-security | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| perl-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| plan | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| plan-canvas | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| plan-orchestrate | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| plan-prd | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| plankton-code-quality | Workflow framework | Skill | Static · SAFE · Complete ([Nov 27, 2026][release-4]) |
| platform-factory | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| pm2 | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| postgres-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| postgres-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| pr | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| prediction-market-oracle-research | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| prediction-market-risk-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| prisma-patterns | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| product-capability | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| product-lens | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| production-audit | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| production-scheduling · upstream-only | Workflow framework | Skill | Static · SAFE · Complete ([Nov 26, 2026][release-5]) |
| project-flow-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| project-init | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| projects | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| promote | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| prompt-caching-strategy | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| prompt-optimizer | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| prp-commit | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| prp-implement | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| prp-plan | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| prp-pr | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| prp-prd | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| prune | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| python-patterns | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| python-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| python-review | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| python-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| python-testing | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| pytorch-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| pytorch-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| quality-gate | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| quality-nonconformance · upstream-only | Workflow framework | Skill | Static · SAFE · Complete ([Nov 26, 2026][release-5]) |
| quarkus-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| quarkus-security | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| quarkus-tdd | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| quarkus-verification | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| rails-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| rails-security | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| ralphinho-rfc-pipeline | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| react-build | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| react-native-patterns | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| react-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| react-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| react-performance | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| react-review | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| react-test | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| react-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| react-testing | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| recsys-pipeline-architect | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| recursive-decision-ledger | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| redis-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| refactor-clean | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| regex-vs-llm-structured-text | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| remotion-video-creation | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| repo-scan | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| research-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| resume-session | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| returns-reverse-logistics · upstream-only | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| review-pr | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| roundhouse-x402 | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| rules-distill | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-build | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| rust-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-review | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| rust-test | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| rust-testing | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| safety-guard | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| santa-loop | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| santa-method | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| save-session | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| scientific-db-openalex-database | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| scientific-db-pubmed-database | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| scientific-db-uspto-database | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| scientific-pkg-gget | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| scientific-thinking-literature-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| scientific-thinking-scholar-evaluation | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| search-first | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| search-first | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security-bounty-hunter | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| security-review | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| security-scan | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| seo | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| sessions | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| setup-pm | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| short-video-distribution | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| skill-comply | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| skill-create | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| skill-health | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| skill-host-compat | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| skill-scout | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| skill-stocktake | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| social-graph-ranker | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| social-publisher | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| springboot-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| springboot-patterns | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| springboot-security | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| springboot-security | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| springboot-tdd | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| springboot-verification | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| story-lifecycle | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| strategic-compact | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| strategic-compact | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| swift-actor-persistence | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| swift-actor-persistence | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| swift-concurrency-6-2 | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| swift-protocol-di-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| swift-protocol-di-testing | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| swiftui-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| taste | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| taste-application | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| taste-distillation | Workflow framework | Skill | Static · DO NOT INSTALL · Complete ([Nov 26, 2026][release-5]) |
| tasteforge-video | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| tdd-workflow | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| tdd-workflow | Workflow framework | Kiro edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| team-agent-orchestration | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| team-builder | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| terminal-opener | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| terminal-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| terraform-patterns | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| test-collaboration | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| test-coverage | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| tinystruct-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| token-budget-advisor | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| token-card | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| typescript-patterns | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| ui-canvas | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| ui-demo | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| ui-to-vue | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| uncloud | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| unified-memory | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| unified-notifications-ops | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| update-codemaps | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| update-docs | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| verification-loop | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| verification-loop | Workflow framework | Kiro edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| video-editing | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| videodb | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 26, 2026][release-3]) |
| visa-doc-translate | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| vite-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1]) |
| vue-patterns | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| vue-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| web-perimeter-owasp-2025-audit | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| windows-desktop-e2e | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| workspace-surface-audit | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| x-api | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| yoruba-localization-testing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |

<a name="family-egm"></a>

### Elephant-Goldfish Model

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| egm-bootstrap-orchestrator | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-codebase-details | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-comprehension | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-design | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-implementation-readiness | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-inventive-catalyst | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-structural | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-style | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-synthesizer | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-zoom-out | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-bootstrap | Workflow framework | Skill | Static · CAUTION · Complete ([Jan 1, 2027][release-14]) |
| egm-brainstorm | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| egm-draft | Workflow framework | Skill | Static · DO NOT INSTALL · Complete ([Dec 29, 2026][release-11]) |
| egm-drift-report | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| egm-lite | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| egm-resolve | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| egm-review | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| egm-review-loop | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| egm.runtime | Workflow framework | Runtime bundle | Static · DO NOT INSTALL · Complete ([Dec 29, 2026][release-12]) |
| / | Workflow framework | Plugin | Static · DO NOT INSTALL · Complete ([Dec 29, 2026][release-12]) |
| / | Workflow framework | Full plugin folder | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |

<a name="family-extensions"></a>

### AIH Extensions

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| code-reviewer | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| security-auditor | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| test-engineer | Workflow framework | Agent | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| web-performance-auditor | Workflow framework | Agent | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| git-guard | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| git-guard | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| lanes-card | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| lanes-card | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| skill-guard | Workflow framework | Hook | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| skill-guard | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| api-and-interface-design | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| ask-sam | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| browser-testing-with-devtools | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| ci-cd-and-automation | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| code-simplification | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| constraint-driven-development | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| deprecation-and-migration | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| documentation-and-adrs | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| doubt-driven-development | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| ask-matt | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| code-review | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| codebase-design | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| diagnosing-bugs | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · CAUTION · Complete ([Nov 25, 2026][release-2]) |
| domain-modeling | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| grill-with-docs | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| implement | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| implement-spec | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| improve-codebase-architecture | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| pr | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| prototype | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| research | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| retro | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| setup-matt-pocock-skills | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| tdd | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| to-spec | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| to-tickets | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| triage | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| wayfinder | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| wizard | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| frontend-ui-engineering | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| git-workflow-and-versioning | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| idea-refine | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| claude-handoff | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ea | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| loop-me | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| perfect-docs | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| setup-ts-deep-modules | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| software-factory | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| writing-beats | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| writing-fragments | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| writing-shape | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| install-commit-gate | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| line-edit | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 28, 2026][release-8]) |
| git-guardrails-claude-code | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · DO NOT INSTALL · Complete ([Nov 25, 2026][release-2]) |
| migrate-to-shoehorn | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| scaffold-exercises | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| observability-and-instrumentation | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| performance-optimization | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| grill-me | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| grilling | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| handoff | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| teach | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| to-questionnaire | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| wait-what | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| writing-for-agents | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| security-and-hardening | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| ship | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| shipping-and-launch | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| source-driven-development | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| webperf | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| extensions.references | Workflow framework | Runtime bundle | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |

<a name="family-gstack"></a>

### gstack

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| autoplan | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| benchmark | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| benchmark-models | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| browse | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| build-check | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| canary | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| captain | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| careful | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| ci-audit | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| codex | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| complexity-killer | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| context-restore | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| context-save | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| design-consultation | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| design-html | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| design-motion | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| design-shotgun | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| design-taste | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| deslop-shared-libs | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| devex-review | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| diagram | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| digital-twin | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| document-generate | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| document-release | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| eval-plan | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| freeze | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| gstack-upgrade | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| guard | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| health | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| ios-clean | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| ios-design-review | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| ios-fix | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| ios-qa | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| ios-sync | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| land-and-deploy | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| landing-report | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| learn | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| make-pdf | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| merge-queue | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| modernize | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| office-hours | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| open-gstack-browser | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| pair-agent | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| plan-ceo-review | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| plan-design-review | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| plan-devex-review | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| plan-eng-review | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| plan-tune | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| port | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| retro | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| review | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| runaway-stopper | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| scrape | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| setup-browser-cookies | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| setup-deploy | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| setup-gbrain | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| gstack-ship | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| skillify | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| spec | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| sync-gbrain | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| test-audit | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| ubicloud | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| unfreeze | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| write-skill | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |

<a name="family-guide"></a>

### AIH Guide

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| aih-guide | Guidance | Agent | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| aih-guide | Guidance | Kimi edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| aih-guide | Guidance | OpenCode edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| manual | Guidance | Document | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |

<a name="family-hyperframes"></a>

### HyperFrames

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| figma | Domain skills | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| hyperframes | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| hyperframes-cli | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| hyperframes-registry | Domain skills | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| media-use | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| remotion-to-hyperframes | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| reverse-any-video | Domain skills | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| slideshow | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| style-sampling | Domain skills | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |

<a name="family-i-have-adhd"></a>

### I Have ADHD

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| i-have-adhd | Domain skills | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |

<a name="family-impeccable"></a>

### Impeccable

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| impeccable | Domain skills | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| impeccable | Domain skills | Antigravity edition | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| impeccable | Domain skills | Claude Code edition | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| impeccable | Domain skills | GitHub Copilot edition | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| impeccable | Domain skills | Cursor edition | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| impeccable | Domain skills | dsh edition | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| impeccable | Domain skills | Kiro edition | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| impeccable | Domain skills | OpenCode edition | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |

<a name="family-modern-web-guidance"></a>

### Google Chrome Modern Web Guidance

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| chrome-extensions | Guidance | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| modern-web-guidance | Guidance | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |

<a name="family-openspec"></a>

### OpenSpec

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| openspec | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| openspec-apply-change | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| openspec-archive-change | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| openspec-bulk-archive-change | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| openspec-continue-change | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| openspec-explore | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| openspec-ff-change | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| openspec-new-change | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| openspec-onboard | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| openspec-propose | Workflow framework | Skill | Static · CAUTION · Complete ([Dec 29, 2026][release-11]) |
| openspec-sync-specs | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| openspec-update-change | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| openspec-verify-change | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |

<a name="family-project-basics"></a>

### Project basics

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| rule-router | Guidance | Document | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| agent-behavior-core | Guidance | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| shared-block | Guidance | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |

<a name="family-pstack"></a>

### pstack

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| comment-sicko | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| comment-sicko | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| poteto-agent | Workflow framework | Agent | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| poteto-agent | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| architect | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| architect | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| arena | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| arena | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| automate-me | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| automate-me | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| benchmark-checklist | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| benchmark-checklist | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| blast-radius | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| blast-radius | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| bro | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| bro | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| correct | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| correct | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| create-formal-verification-skill | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| create-formal-verification-skill | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| create-verification-skill | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| create-verification-skill | Workflow framework | Claude Code edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| figure-it-out | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| figure-it-out | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| how | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| how | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| in-your-own-words | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| in-your-own-words | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| interrogate | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| interrogate | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ketchup | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ketchup | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ketchup-video | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| ketchup-video | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| maintain-formal-verification-skill | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| maintain-formal-verification-skill | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| maintain-verification-skill | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| maintain-verification-skill | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| make-bot-ui | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · DO NOT INSTALL · Complete ([Nov 25, 2026][release-2]) |
| make-bot-ui | Workflow framework | Claude Code edition | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · DO NOT INSTALL · Complete ([Nov 25, 2026][release-2]) |
| no-comments | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| no-comments | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| no-prose | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| no-prose | Workflow framework | Claude Code edition | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| poteto-help | Workflow framework | Skill | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| poteto-help | Workflow framework | Claude Code edition | Static · SAFE · Complete ([Dec 29, 2026][release-11]) |
| poteto-mode | Workflow framework | Skill | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| poteto-mode | Workflow framework | Claude Code edition | Static · CAUTION · Partial ([Dec 29, 2026][release-11]) |
| principle-attack-the-premise | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-attack-the-premise | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-boundary-discipline | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-boundary-discipline | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-build-the-lever | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-build-the-lever | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-encode-lessons-in-structure | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-encode-lessons-in-structure | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-exhaust-the-design-space | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-exhaust-the-design-space | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-experience-first | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-experience-first | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-explain-the-number | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-explain-the-number | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-fix-root-causes | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-fix-root-causes | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-foundational-thinking | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-foundational-thinking | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-guard-the-context-window | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-guard-the-context-window | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-laziness-protocol | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-laziness-protocol | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-make-operations-idempotent | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-make-operations-idempotent | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-migrate-callers-then-delete-legacy-apis | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-migrate-callers-then-delete-legacy-apis | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-minimize-reader-load | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-minimize-reader-load | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-model-the-domain | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-model-the-domain | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-never-block-on-the-human | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-never-block-on-the-human | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-outcome-oriented-execution | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-outcome-oriented-execution | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-prove-it-works | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-prove-it-works | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-redesign-from-first-principles | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-redesign-from-first-principles | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-separate-before-serializing-shared-state | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-separate-before-serializing-shared-state | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-sequence-verifiable-units | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-sequence-verifiable-units | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-subtract-before-you-add | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-subtract-before-you-add | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| principle-test-behavior-not-implementation | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-test-behavior-not-implementation | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-type-system-discipline | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| principle-type-system-discipline | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| recall | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| recall | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| reflect | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| reflect | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| reframe | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| reframe | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| setup-pstack | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| setup-pstack | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| sharpen | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| sharpen | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| show-me-your-work | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| show-me-your-work | Workflow framework | Claude Code edition | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| statechart | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| statechart | Workflow framework | Claude Code edition | Static · DO NOT INSTALL · Partial ([Dec 29, 2026][release-11]) |
| swarm | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| swarm | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| tdd | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| tdd | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| teach | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| teach | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| technical-writing | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| technical-writing | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| typescript-best-practices | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| typescript-best-practices | Workflow framework | Claude Code edition | AI · CAUTION · Complete ([Nov 4, 2026][release-1]) |
| unslop | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| unslop | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| why | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| why | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |

<a name="family-serena"></a>

### Serena

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| serena | AI setup | AI setup | [See qualifications](../README.md#data) |
| serena | AI setup | MCP server | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |

<a name="family-superpowers"></a>

### Superpowers

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| session-start | Workflow framework | Hook | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| session-start | Workflow framework | Claude Code edition | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| session-bootstrap | Workflow framework | Rule | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| brainstorming | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| diagnosing-superpowers | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 26, 2026][release-3]) |
| dispatching-parallel-agents | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| executing-plans | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| finishing-a-development-branch | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| receiving-code-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| requesting-code-review | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| subagent-driven-development | Workflow framework | Skill | Static · CAUTION · Partial ([Nov 27, 2026][release-7]) |
| systematic-debugging | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| test-driven-development | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| using-git-worktrees | Workflow framework | Skill | AI · CAUTION · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| using-superpowers | Workflow framework | Skill | AI · DO NOT INSTALL · Complete ([Nov 4, 2026][release-1])<br>Static · DO NOT INSTALL · Complete ([Nov 25, 2026][release-2]) |
| verification-before-completion | Workflow framework | Skill | AI · SAFE · Complete ([Nov 4, 2026][release-1])<br>Static · SAFE · Complete ([Nov 25, 2026][release-2]) |
| writing-plans | Workflow framework | Skill | AI · SAFE · Complete ([Nov 26, 2026][release-3]) |
| writing-skills | Workflow framework | Skill | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |
| / | Workflow framework | Plugin | Static · DO NOT INSTALL · Partial ([Nov 27, 2026][release-7]) |

<a name="family-web-artifacts"></a>

### Web artifacts

| Name | Category | Type | Published scans |
| --- | --- | --- | --- |
| web-artifacts-builder-modern | Domain skills | Skill | Static · SAFE · Complete ([Nov 26, 2026][release-5]) |

## Sources and refresh

- Catalog data revision [`864b8b12c03c`](https://github.com/samartomar/aih-catalog/tree/864b8b12c03c74c05d9577f866ec24fff5e92080/data).
- [Nov 4, 2026][release-1] (`scan-catalog-results-20261104-e935f39b9f3148a5`). Index SHA-256 `8f26f56299fdcb8ab449f5f045a81e8d445a5bc7cb4a1e5ac7fc1ee23192eb27`.
- [Nov 25, 2026][release-2] (`scan-catalog-results-20261125-static-r2-4c41927d737cbb61`). Index SHA-256 `3dbccb92bfc9a8d66c4d5162cb612750cf784da5690cc49ff6b2dc2865b3787f`.
- [Nov 26, 2026][release-3] (`scan-catalog-results-20261126-ai-r1-d49d470d4176a239`). Index SHA-256 `5bb4c3f2370101db3f825942ee6f1aa8c8bd78d83db64e783867fb8780c0bb93`.
- [Nov 27, 2026][release-4] (`scan-catalog-results-20261126-static-r1-0fdb7e88c8fa3c9a`). Index SHA-256 `a23ddf8a0955feb3faca8812acfa81619cc8950fc25c64d06a104c80f650acbb`.
- [Nov 26, 2026][release-5] (`scan-catalog-results-20261126-static-r1-30f45461de2c9123`). Index SHA-256 `e00c040c52031d32d066554d542b5243abd333741237f67cb9b7048104128ea1`.
- [Nov 27, 2026][release-6] (`scan-catalog-results-20261126-static-r1-c59b6c6883bbab06`). Index SHA-256 `3c03f297ccedef6aad1e677c2af733696f74cc58a5e0f0fe96b6efcec44ad82e`.
- [Nov 27, 2026][release-7] (`scan-catalog-results-20261127-reviewed-static-r1-c518a5f49aa9040d`). Index SHA-256 `989f1951e8ae1fb731b90d00a19b09e58b22f61f6f0791736b76f7911532dc1c`.
- [Nov 28, 2026][release-8] (`scan-catalog-results-20261128-refresh-static-r1-0682de7d5ac1c01c`). Index SHA-256 `5096f0ef90e02110d6e87b5ac80ab20f60b49d3a946f1117aa63e77ac02e1453`.
- [Nov 29, 2026][release-9] (`scan-catalog-results-20261129-archify-static-r1-e090f055981aad18`). Index SHA-256 `91d440fd4c4d001888aeaa08e6b9faf71e9911895f08aa9f9038e73584f73cdc`.
- [Dec 4, 2026][release-10] (`scan-catalog-results-20261204-i-have-adhd-static-r1-794138acbe02a358`). Index SHA-256 `49ff8b7091a0f75d2154106719a15e854837286bcf5de08d5e0b0f54c846a8da`.
- [Dec 29, 2026][release-11] (`scan-catalog-results-20261229-december-full-r2-6e2861690753c0da`). Index SHA-256 `39a683e9a84e2e3b764cfe2a216ab8968492330262a5f15bd67f40587c417aad`.
- [Dec 29, 2026][release-12] (`scan-catalog-results-20261229-egm2-complete-r2-5a607fa9a27f7378`). Index SHA-256 `1bce658180f5bce759c936f7480acb2037b922dece5f4152e2ca3b4f02d89a17`.
- [Dec 30, 2026][release-13] (`scan-catalog-results-20261230-archify-timeout15-r2-0fc0daa2b2edaa18`). Index SHA-256 `4fce9ce0ec25b7a38e8375f88e74d12b145227a537f218699c51973dfd5e84d2`.
- [Jan 1, 2027][release-14] (`scan-catalog-results-20270101-egm-bootstrap-r3-5676a609c60a2a72`). Index SHA-256 `d854183d593905236bdbac6b0606ff5f4e6db5d0119cd501cfd9953c1604187b`.
- [Jan 1, 2027][release-15] (`scan-catalog-results-20270101-resolver-r1-1ca08fb9298094dd`). Index SHA-256 `33c427e82d65a5c4bdd959a48459c2e3e04a83f2fcd205617e0f5166f28d139f`.

The generator checks SHA-256 for each downloaded index, archive and summary. It matches summaries by exact Scan key and shows the newest revision for each scan type. For signature verification and more on what a rating or completeness means, see [Scan's instructions](https://github.com/samartomar/aih-scan#signing-and-verification).

From a current Catalog checkout with Git, Node.js 26 and an authenticated GitHub CLI (`gh`), run the commands below. The generator reads the committed Catalog data and public Scan releases. Review the regenerated report and lookup CSV before committing them.

```sh
npm ci --ignore-scripts
npm run build:dist
node tools/catalog-scan-coverage.mjs --write
```

To reproduce this snapshot, run the same generator with the exact revision and release tags. It prints the Markdown to standard output. Add `--csv` to print the lookup instead.

```sh
node tools/catalog-scan-coverage.mjs --catalog 864b8b12c03c74c05d9577f866ec24fff5e92080 \
  --release scan-catalog-results-20261104-e935f39b9f3148a5 \
  --release scan-catalog-results-20261125-static-r2-4c41927d737cbb61 \
  --release scan-catalog-results-20261126-ai-r1-d49d470d4176a239 \
  --release scan-catalog-results-20261126-static-r1-0fdb7e88c8fa3c9a \
  --release scan-catalog-results-20261126-static-r1-30f45461de2c9123 \
  --release scan-catalog-results-20261126-static-r1-c59b6c6883bbab06 \
  --release scan-catalog-results-20261127-reviewed-static-r1-c518a5f49aa9040d \
  --release scan-catalog-results-20261128-refresh-static-r1-0682de7d5ac1c01c \
  --release scan-catalog-results-20261129-archify-static-r1-e090f055981aad18 \
  --release scan-catalog-results-20261204-i-have-adhd-static-r1-794138acbe02a358 \
  --release scan-catalog-results-20261229-december-full-r2-6e2861690753c0da \
  --release scan-catalog-results-20261229-egm2-complete-r2-5a607fa9a27f7378 \
  --release scan-catalog-results-20261230-archify-timeout15-r2-0fc0daa2b2edaa18 \
  --release scan-catalog-results-20270101-egm-bootstrap-r3-5676a609c60a2a72 \
  --release scan-catalog-results-20270101-resolver-r1-1ca08fb9298094dd
```

[release-1]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261104-e935f39b9f3148a5
[release-2]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261125-static-r2-4c41927d737cbb61
[release-3]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261126-ai-r1-d49d470d4176a239
[release-4]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261126-static-r1-0fdb7e88c8fa3c9a
[release-5]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261126-static-r1-30f45461de2c9123
[release-6]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261126-static-r1-c59b6c6883bbab06
[release-7]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261127-reviewed-static-r1-c518a5f49aa9040d
[release-8]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261128-refresh-static-r1-0682de7d5ac1c01c
[release-9]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261129-archify-static-r1-e090f055981aad18
[release-10]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261204-i-have-adhd-static-r1-794138acbe02a358
[release-11]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261229-december-full-r2-6e2861690753c0da
[release-12]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261229-egm2-complete-r2-5a607fa9a27f7378
[release-13]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20261230-archify-timeout15-r2-0fc0daa2b2edaa18
[release-14]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20270101-egm-bootstrap-r3-5676a609c60a2a72
[release-15]: https://github.com/samartomar/aih-scan/releases/tag/scan-catalog-results-20270101-resolver-r1-1ca08fb9298094dd
