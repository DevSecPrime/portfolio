# Engineering 11. Documentation Standards

> **Status:** Standard · **Applies to:** All projects and this handbook · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `README.md`, `01-project-standards.md`, `02-system-architecture.md`, `03-ai-tool-setup.md`

## 1. Purpose and scope

Documentation is read by developers, reviewers, operators and AI coding agents. It has to be findable, current, and precise enough that an agent can follow it without guessing. This document covers:

- What every project MUST document (§2).
- How to write rules and guides (§3–§5).
- The standard document format and metadata used by this handbook (§6).
- How this handbook is validated and changed (§7–§8).

## 2. Project documentation

The required project documents are listed in `01-project-standards.md` §9. Recommended layout:

```text
README.md                 # What it is, how to run it locally, where docs live
AGENTS.md                 # Entry point for AI agents (03-ai-tool-setup.md §5)
GLOSSARY.md               # Domain terms and their meaning in code
docs/
├── architecture.md       # Context, containers, key flows
├── adr/                  # Architecture Decision Records (02-system-architecture.md §11)
├── api/                  # OpenAPI spec or link to it
├── runbooks/             # Deployment, rollback, incident and alert runbooks
└── specs/                # Feature specifications
```

Rules:
- Documentation MUST live in the repository next to the code it describes, and change in the same pull request as the behavior it describes.
- A PR that changes behavior, an API, configuration, the schema or operations MUST update the affected documents (`engineering/04-code-review.md` §7).
- Generated documentation (OpenAPI, type docs) SHOULD be generated from code rather than written by hand.
- ADRs are never rewritten after acceptance. A changed decision gets a new ADR that supersedes the old one.

## 3. Rule language

Use the keywords defined in `README.md`, in capitals, only for rules:

| Keyword | Meaning | Write it when |
|---|---|---|
| **MUST / MUST NOT** | Required; violation blocks merge or release unless an exception is approved | The rule can be checked and the risk of breaking it is real |
| **SHOULD / SHOULD NOT** | Default; deviation needs a stated reason | Good practice with legitimate exceptions |
| **MAY** | Optional | Allowed, not expected |

Writing rules that people and agents can apply:
- One rule per bullet. Put the condition first: "Webhook handlers MUST verify the signature", not "Signatures are important".
- Make the rule checkable. Avoid "appropriate", "where needed" and "as necessary" in MUST rules; say what is appropriate, or use SHOULD.
- Do not use lower-case "must" or "never" for something that is only advice. Rephrase it as plain guidance.
- State each rule in one canonical document. Elsewhere, link to it (`file.md` §N) instead of restating it. A restated rule drifts and later contradicts the original.
- When a rule depends on a tool version, say which version, and mark version-dependent behavior as such.
- Pair each MUST with how it is enforced (lint rule, test, CI check, review checklist) where possible.

## 4. Writing style

- Write for a developer new to the project. Define terms on first use or link to `GLOSSARY.md`.
- Use short sentences, active voice and present tense.
- Prefer lists and tables for rules and options; use prose for reasoning.
- Examples MUST be correct for the stated versions, free of real secrets and personal data, and marked as examples when they are not the only valid form.
- Use relative repository paths in backticks (`backend/03-api-guidelines.md`) for cross-references. The handbook site turns them into links.
- Do not paste large code from the codebase into docs; link to the file instead.

## 5. Document structure

Each handbook document MUST follow this order:

1. Title: `# <Area> <NN>. <Title>` (for example `# Backend 06. Integrations & Background Jobs`), where `<NN>` matches the file name. Documents at the top level of the handbook have no area (`# 01. Project Standards`).
2. Metadata block (§6).
3. `## 1. Purpose` or `## 1. Purpose and scope`. New documents MUST start this way. Older documents whose §1 is already a content section keep their numbering, because other documents reference those section numbers; do not renumber a document only to add a purpose section.
4. Numbered sections `## N. Title` and, where needed, subsections `### N.M Title`. Do not skip heading levels.
5. A checklist as the last numbered section.

Rules:
- One subject per document. When a document passes about 400 lines or covers two subjects, split it and leave a link at the old location.
- Section numbers are referenced from other documents (`file.md` §N). When renumbering, update every reference; the validation script (§7) reports broken ones.
- Code fences MUST declare a language (`ts`, `sql`, `bash`, `text`).
- Tables MUST have the same number of cells in every row.

## 6. Metadata

Every handbook document except `README.md` starts with this block directly under the title:

```md
> **Status:** Standard · **Applies to:** Backend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `database/01-database-architecture.md`, `backend/05-business-logic.md`
```

| Field | Values |
|---|---|
| Status | `Standard` (in force), `Draft` (proposed, not yet binding), `Deprecated` (kept for reference; link to the replacement) |
| Applies to | Who or what the document governs: Frontend, Backend, Database, Operations, AI tools, All projects |
| Owner | The role responsible for keeping it current |
| Last reviewed | ISO date of the last full review, not the last typo fix |
| Related | Two to five closely related documents |

`README.md` carries the handbook-level metadata (version, owner, last reviewed) instead. A plain block is used rather than YAML front matter so the metadata renders on the website and reads naturally for AI tools.

## 7. Validating the handbook

Run the validation script from the handbook project before every change is merged:

```bash
npm run validate:docs
```

It checks, without network access or a running server:

| Check | Severity |
|---|---|
| A referenced `.md` file does not exist | Error |
| A `§N` reference points to a section that does not exist | Error |
| A document is missing from the `README.md` document map or the site navigation | Error |
| A document has no metadata block or an invalid field value | Error |
| The title does not follow §5 or does not match the file number | Error |
| The last numbered section does not contain a checklist | Error |
| Invalid Markdown structure: table rows with the wrong cell count, unclosed code fences, skipped heading levels, duplicate section numbers | Error |
| The same MUST/SHOULD rule appears word-for-word in more than one document | Warning |
| A MUST and a MUST NOT rule in different documents look like opposites of each other | Warning |
| An outdated tool reference (for example `husky install`, `.eslintrc` for new projects, `.cursorrules`) appears outside a migration note | Warning |
| `Last reviewed` is older than 12 months | Warning |
| A document is longer than about 400 lines | Warning |

Warnings are reviewed by the author: fix them, or confirm in the PR why they are intended. After a content change, also run the site build and the link check (`npm run build`, then `npm run check:links` against a running server) as described in the handbook project's README.

## 8. Changing the handbook

- Changes go through a pull request reviewed by the document owner.
- Update `Last reviewed` on documents that were fully reviewed.
- Add a changelog row to `README.md` and raise the version: minor for new or changed rules, patch for corrections that do not change a rule.
- A change to a MUST rule SHOULD be announced to the teams that use the handbook, because projects pin a handbook version (`03-ai-tool-setup.md` §3).
- New documents MUST be added to the `README.md` document map, the topic index in `03-ai-tool-setup.md` §4 and the site navigation.

## 9. Documentation checklist

- [ ] Behavior, API, schema, configuration and operational changes are reflected in docs in the same PR.
- [ ] Rules use MUST/SHOULD/MAY correctly and are checkable.
- [ ] Each rule is stated once and linked elsewhere.
- [ ] Examples are correct for the stated versions and contain no secrets.
- [ ] Metadata block is present and current.
- [ ] `npm run validate:docs` passes with no errors; warnings are explained.
