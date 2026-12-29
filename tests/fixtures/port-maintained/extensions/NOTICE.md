# Notice

Both upstream projects use the MIT license. See [`licenses/`](licenses/) for the license texts and [`vendor.lock.json`](vendor.lock.json) for the exact commits.

| Upstream | Copyright | Included in this repository |
|---|---|---|
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | (c) 2025 Addy Osmani | 16 skills under `skills/`, `agents/`, `commands/ship.md`, `commands/webperf.md`, `references/` and the license |
| [mattpocock/skills](https://github.com/mattpocock/skills) | (c) 2026 Matt Pocock | Only the license. The installer fetches Matt's skills directly from his repository. |

Vendored files are modified: every change is an exact patch listed in `scripts/upstream.config.mjs`, applied by `scripts/vendor.mjs`. `skills/ask-sam/`, `skills/install-commit-gate/` and `skills/line-edit/` are original to this repo. `skills/line-edit/` copies no upstream text; its rules follow the writing practice of [mattpocock/skills](https://github.com/mattpocock/skills).
