# Engineering 05. AI-Assisted Development

> **Status:** Standard · **Applies to:** AI tools, all code · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `03-ai-tool-setup.md`, `engineering/07-ai-agent-skills-and-workflows.md`, `engineering/02-security-guidelines.md`

## 1. Purpose

AI tools may help with research, planning, coding, refactoring, tests, documentation and debugging. The developer remains responsible for correctness, security, licensing and maintainability of all submitted work.

This document is the **AI usage policy**: what is allowed, what data may be shared, what AI-generated code must meet and who is accountable. The day-to-day workflow for AI coding agents is in `engineering/07-ai-agent-skills-and-workflows.md`; instruction files (`AGENTS.md`, `CLAUDE.md`) and permission tiers are in `engineering/12-ai-agent-instructions-and-permissions.md`, prompt examples in `engineering/13-ai-prompt-examples.md`, and reusable agent skills in `engineering/08-ai-agent-skills.md`.

## 2. AI usage policy

- Developers MAY use AI tools for project work only through tools and accounts approved by the organization. The approved list SHOULD state, per tool, which data classifications may be shared and whether the provider may retain or train on that data.
- Client or employer contracts that restrict AI use take precedence over this handbook. Check them at project kickoff (`01-project-standards.md`).
- AI-generated code MUST meet the same engineering, testing, security and review standards as manually written code.
- AI-assisted work MUST follow the standard AI development workflow (`engineering/07-ai-agent-skills-and-workflows.md` §3), using the track that matches the change's risk.
- PRs SHOULD state whether AI was used substantially and how the output was verified (PR template in `engineering/04-code-review.md` §6). Disclosure helps reviewers focus; it does not shift responsibility.
- Agent skills and plugins used on project code MUST come from the approved skills registry (`engineering/08-ai-agent-skills.md` §2.6).

## 3. Approved use

AI MAY be used to:
- Explain unfamiliar code and technologies.
- Clarify requirements and identify missing business rules and edge cases.
- Draft specifications, implementation plans, tasks and test cases.
- Generate boilerplate and documentation.
- Implement approved tasks in small, reviewed increments.
- Suggest refactoring and performance improvements.
- Review code for potential defects.
- Help interpret logs after sensitive data is removed.

## 4. Prohibited or restricted use

- MUST NOT submit production secrets, credentials, private keys, tokens or confidential customer data to an unapproved AI service.
- MUST NOT paste personal or regulated data unless the tool and use are explicitly approved.
- MUST NOT accept generated code without review.
- MUST NOT use AI output as proof that code is secure or correct.
- MUST NOT allow AI to make unreviewed production changes.
- MUST NOT generate or run destructive database or infrastructure commands without understanding and approval.
- MUST NOT give AI agents access to production databases, production credentials or production deployment.
- MUST NOT install or run unreviewed third-party agent skills, plugins or MCP servers on project code.

## 5. Responsible vibe coding

"Vibe coding" means describing what you want in natural language and letting AI write most of the code, often without reading it closely. It is useful for exploring ideas. It is not acceptable for code that ships without the controls below.

| Context | Allowed approach |
|---|---|
| Throwaway prototypes, spikes, demos with fake data, personal experiments | Vibe coding MAY be used. Keep it out of the main branch, or clearly mark it as a prototype that will be rewritten |
| Code that will be merged into a product codebase | MUST follow the standard workflow: clarified requirements, plan, small steps, tests, review |
| Security, authentication, payments, personal data, database migrations, infrastructure | Vibe coding MUST NOT be used. Use the Full track (`engineering/07-ai-agent-skills-and-workflows.md` §3.2) |

Rules:
- Prototype code MUST NOT be promoted to production "because it works". Re-implement it through the normal workflow, using the prototype as a reference.
- If you cannot explain how a piece of generated code works, you MUST NOT submit it.
- Speed is not a reason to skip tests, review or the definition of done.

## 6. AI-generated code requirements

For AI-generated code, the developer MUST:
1. Understand the requirement and intended design.
2. Check compatibility with the project's framework and package versions.
3. Review every changed file.
4. Verify authorization, validation and data access.
5. Inspect generated SQL and migrations.
6. Check dependency licenses, maintenance and security.
7. Run formatter, lint, type-check, tests and build.
8. Verify behavior manually for important user workflows.
9. Remove invented APIs, placeholders and unused code.
10. Document significant design decisions.
11. Confirm existing code was reused where suitable and no unnecessary abstractions were added (`engineering/01-coding-standards.md` §9).
12. Confirm the change contains nothing unrelated to the task.
13. Confirm tests verify the requirements, and that new tests failed before the change where TDD applies (`engineering/03-testing-guidelines.md` §11).

The detailed agent coding rules, including Next.js, NestJS, TypeScript and database considerations, are in `engineering/07-ai-agent-skills-and-workflows.md` §6.

## 7. Context and prompt guidelines

Which instruction source wins when they disagree (`AGENTS.md`, project docs, this handbook, tool files) is defined in `03-ai-tool-setup.md` §2.1.

Provide AI with:
- Relevant requirements and acceptance criteria.
- Existing architecture and coding conventions.
- Exact framework/package versions when relevant.
- Allowed files and scope of change.
- Constraints and non-goals.
- Expected tests and output format.

Do not provide secrets or unnecessary proprietary information. Use sanitized examples.

Additional guidelines:
- Keep shared project context in instruction files (`AGENTS.md`, `GLOSSARY.md`, ADRs) instead of repeating it in every prompt (`engineering/12-ai-agent-instructions-and-permissions.md` §2).
- Point the AI at a good existing example to copy ("follow the pattern in the members module").
- Ask for a plan before code for anything beyond a small change, and ask the AI to list its assumptions.
- Give one task per session or prompt. Start a fresh session for an unrelated task; long sessions lose context.
- Ask for evidence: the commands run and their results, not just "tests pass".
- Practical prompt examples for features, bugs, schema changes, code review and architecture review are in `engineering/13-ai-prompt-examples.md` §2.

## 8. AI code review

Review generated code for:
- Incorrect or outdated framework APIs.
- Insecure defaults.
- Missing authorization.
- Weak validation.
- SQL injection or unsafe query construction.
- Race conditions and transaction errors.
- Inadequate error handling.
- Performance issues and unnecessary dependencies.
- License/copyright concerns.
- Tests that merely repeat implementation assumptions.
- Duplicated logic or new code where existing code could have been reused.
- Changes outside the task's scope.

Review covers both engineering standards and requirement compliance on the complete diff. See `engineering/04-code-review.md` §9 and `engineering/07-ai-agent-skills-and-workflows.md` §10.

## 9. Agent and tool permissions

For AI agents with repository, shell, browser or deployment access:
- Grant least privilege.
- Restrict writable paths where supported.
- Require confirmation for destructive operations.
- Do not give agents production secrets or production credentials (MUST NOT; see `engineering/12-ai-agent-instructions-and-permissions.md` §5).
- Review diffs before accepting changes.
- Keep audit logs for high-impact operations.
- Require human approval for production deployment and data deletion.
- AI agents MUST NOT independently perform destructive operations on production.

Permission tiers (read-only, workspace write, elevated, never), command allow lists and the list of destructive commands that always need approval are defined in `engineering/12-ai-agent-instructions-and-permissions.md` §5.

## 10. Accountability

The PR author owns the submitted code regardless of whether it was written manually or generated by AI. “AI generated it” is not an acceptable reason for an unverified implementation.

AI-generated code MUST meet exactly the same engineering, testing, security and review standards as manually written code. Reviewers apply the same bar to all code and MAY ask the author to explain any part of a change.

## 11. AI development checklist

- [ ] An approved tool was used, and no sensitive data was shared with an unapproved tool.
- [ ] The workflow track matched the change's risk (`engineering/07-ai-agent-skills-and-workflows.md` §3.2).
- [ ] Requirements and acceptance criteria were clear before implementation.
- [ ] Existing code was inspected and reused where suitable.
- [ ] Output was reviewed and understood.
- [ ] Dependencies and APIs were verified against installed versions.
- [ ] Security and data access were reviewed.
- [ ] Tests verify requirements, not implementation assumptions.
- [ ] Tests, lint, type-check and build passed.
- [ ] Generated placeholders, dead code and unrelated changes were removed.
- [ ] Documentation and instruction files were updated where affected.
- [ ] Agent permissions were limited; no destructive or production action ran without approval.
- [ ] Human reviewer approved the change.
