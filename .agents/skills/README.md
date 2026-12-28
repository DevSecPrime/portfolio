# Approved agent skills

Registry required by `development-guidelines/engineering/08-ai-agent-skills.md` §2.6. This folder holds only the list.
The skills are installed once per computer in `~/.agents/skills/`, so every project can use them. Claude Code does not
read that folder, so `~/.claude/skills/` holds one symlink per skill.

Cloning this repository does not install the skills. On a new computer, follow "Add or update a skill" below.

`AGENTS.md` and the handbook win over any skill, including rules a skill calls mandatory.

## Skills by responsibility

| Area | Skills | Rules |
|---|---|---|
| Frontend and design | `hallmark`, `ui-ux-pro-max`, `unslop`, `hairline-create`, `hairline-adopt` | `development-guidelines/frontend/` |
| Backend | None | `development-guidelines/backend/` |
| Database | None | `development-guidelines/database/` |
| Testing | None | `development-guidelines/engineering/03-testing-guidelines.md` |
| Security | None | `development-guidelines/engineering/02-security-guidelines.md` |
| Documentation | None | `development-guidelines/engineering/11-documentation-standards.md` |

"None" is not a gap: agents follow the handbook directly. Add a project skill once the same instructions have been
repeated to agents several times (`development-guidelines/engineering/08-ai-agent-skills.md` §3).

## Which design skill to use

The design skills overlap and can disagree. Use one to set the direction for a task, not several.

| Job | Use |
|---|---|
| Design a new page or site | `hallmark` |
| Look up palettes, fonts, UX, accessibility or stack guidance | `ui-ux-pro-max` |
| Fix an existing screen that looks AI-generated | `unslop` |
| Draw an isometric line figure, or turn an SVG into one | `hairline-create`, `hairline-adopt` |

## Registry

All are third-party, model-invoked, owned by the repository owner and were reviewed on 2026-12-28.

| Skill | Source | Commit | License |
|---|---|---|---|
| `ui-ux-pro-max` | `nextlevelbuilder/ui-ux-pro-max-skill`, `.claude/skills/ui-ux-pro-max` | `336a501bafa5d34c3d91f39b45d35636d410252b` | MIT |
| `hallmark` | `Nutlope/hallmark`, `skills/hallmark` | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | MIT |
| `hairline-create`, `hairline-adopt` | `lucasmarkes/hairline`, `skills/` | `034f4bf9902c6adcf3cf39d82f85e6010cb4e094` | MIT |
| `unslop` | `heydamir/unslop`, `skills/unslop` | `86c7e48a902b3ebab404a79489efdf16ae068773` | CC BY 4.0, keep the credit |

Copies are unmodified, except that the upstream `LICENSE` was added where the skill folder lacked one. The review
read every `SKILL.md` in full and scanned scripts and supporting files for network, process, file and hidden-text risks.
It did not read every reference file line by line.

### Behavior to know about

| Skill | Behavior | Rule in this project |
|---|---|---|
| `hallmark` | `scripts/install-hook.mjs` adds a hook to Claude Code settings | Do not run without approval |
| `hallmark` | `scripts/imagegen.mjs` calls a paid API when `TOGETHER_API_KEY` is set | Do not run without approval |
| `hallmark` | Can download photos from Wikimedia Commons; writes to `.hallmark/` | Allowed for an approved design task |
| `hairline-create` | `look.mjs` installs `playwright-core` into the user's cache folder, outside this repository | Ask before the first run |
| `unslop` | `scripts/snapshot.mjs` fetches the page it is given | Only use URLs the user supplied |
| `ui-ux-pro-max` | Local search only, needs Python 3. `--persist` writes to `design-system/` | Allowed for an approved design task |

## Evaluated, not installed

| Item | Reason |
|---|---|
| Astryx (`facebook/astryx`, now `meta/astryx`) | A React 19 component library, not only a skill. It needs npm packages and an application, and its skill tells agents to install a global CLI. Decide with the stack, and record the choice in an ADR |

## Add or update a skill

1. Evaluate it against `development-guidelines/engineering/08-ai-agent-skills.md` §2.5.
2. Copy the skill folder to `~/.agents/skills/<name>` from the commit listed above. Do not run its installer.
3. Link it for Claude Code: `ln -s ../../.agents/skills/<name> ~/.claude/skills/<name>`.
4. Update the tables above. For an update, review the upstream diff first. An update affects every project.
