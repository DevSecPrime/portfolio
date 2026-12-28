# Engineering 04. Code Review

> **Status:** Standard · **Applies to:** All code · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/01-coding-standards.md`, `engineering/06-eslint-prettier-husky-git.md`, `engineering/05-ai-development.md`

## 1. Purpose

Code review protects architecture, security, maintainability and product behavior. It is a required quality gate, not a formality.

## 2. Pull request rules

- All changes MUST be submitted through a pull request.
- Direct pushes to `main` or the production branch MUST be blocked.
- Each PR MUST have a clear description and linked task/issue.
- PRs MUST describe behavior changes, test evidence, migration impact and deployment notes.
- At least one qualified reviewer MUST approve; sensitive architecture/security changes may require a technical lead or security reviewer.
- Authors MUST resolve review comments or document why a suggestion is not adopted.
- Required CI checks MUST pass before merge.
- Keep PRs focused and reasonably small.
- Every PR MUST be approved by a human reviewer. An AI review, an AI agent or a bot account MUST NOT count as the required approval, and an agent MUST NOT approve or merge a PR it authored.

## 3. Branch naming

Examples:
```text
feature/user-management
feature/payment-webhook
bugfix/login-validation
hotfix/authorization-bypass
release/v1.2.0
```

Use the team's agreed branch strategy. Do not maintain a `develop` branch unless the release workflow benefits from it.

## 4. Commit messages

Projects MUST use **Conventional Commits** validated by **commitlint** on the `commit-msg` hook (see `engineering/06-eslint-prettier-husky-git.md` for full rules, invalid examples and config).

```text
feat(users): add user invitation
fix(auth): reject expired refresh token
test(billing): cover duplicate webhook delivery
docs(api): update pagination contract
refactor(frontend): extract shared user summary component
chore(deps): bump eslint to supported minor release
```

Squashed PR titles SHOULD follow the same `type(scope): subject` format when the platform uses squash merge.

## 5. Reviewer responsibilities

Reviewers MUST consider:
- Correctness against acceptance criteria.
- Architecture and module boundaries.
- Security and authorization.
- Data integrity and migration safety.
- Error handling and observability.
- Performance and query behavior.
- Test quality and coverage of risk.
- API compatibility.
- Documentation and operational impact.

Reviewers SHOULD focus on material issues, explain why a change is risky and suggest a practical alternative. Style-only feedback should be automated where possible.

## 6. Pull request template

```md
## Summary
What changed and why?

## Related task
Link:

## Scope
Included:
Not included:

## Implementation notes
Architecture/API/database impact:

## Validation
- [ ] Lint
- [ ] Type-check
- [ ] Unit tests
- [ ] Integration/API tests
- [ ] Build
- [ ] Manual verification

## Security and data
Authorization, sensitive data, migration or tenant impact:

## Deployment
Environment variables, migration order, feature flags, rollback:

## AI assistance
- [ ] No substantial AI assistance
- [ ] AI-assisted: tool/skills used: ...
- [ ] I reviewed the complete diff and can explain every change
- [ ] Spec / acceptance criteria compliance checked (see Related task)
- [ ] Tests were run independently (locally or in CI), not taken from an AI summary

## Screenshots / API examples
Add where useful.
```

## 7. Code review checklist

- [ ] Meets acceptance criteria.
- [ ] Follows approved architecture and boundaries.
- [ ] No secrets or sensitive data exposed.
- [ ] Input validation and authorization are correct.
- [ ] Resource ownership and tenant scope are enforced.
- [ ] Database changes are safe and reviewed.
- [ ] Errors and logs are appropriate.
- [ ] Tests cover important behavior and edge cases.
- [ ] API contracts and documentation are updated (`engineering/11-documentation-standards.md` §2).
- [ ] Public/indexable routes meet `frontend/06-public-pages-seo-geo-aeo.md` when changed.
- [ ] No unnecessary dependencies or unrelated changes.
- [ ] Existing code was reused where suitable; no speculative abstractions (`engineering/01-coding-standards.md` §9).
- [ ] For AI-assisted changes: the checks in §9 are done.
- [ ] CI checks pass.
- [ ] Deployment and rollback impact is understood.

## 8. Merge rules

- Use squash or the team's documented merge strategy consistently.
- Delete merged feature branches unless needed for release management.
- Do not merge with unresolved blocking comments.
- Do not bypass required checks without documented incident-level approval.
- Keep the main branch deployable.

## 9. Reviewing AI-generated changes

AI-generated and AI-assisted changes follow every rule in this document. Because AI produces plausible code quickly, reviews of these changes MUST also cover the points below. Policy and agent workflow are in `engineering/05-ai-development.md` and `engineering/07-ai-agent-skills-and-workflows.md` §10.

### 9.1 Two review perspectives

Review each change from two separate perspectives:

1. **Engineering standards:** architecture and module boundaries, security and authorization, maintainability, performance and queries, tests, and the handbook rules.
2. **Requirement compliance:** does the change do what the task, spec and acceptance criteria ask? Check each acceptance criterion, then look for anything missing, anything added that was not asked for, and behavior that differs from the spec.

An implementation can pass every standard and still build the wrong thing. Both perspectives are required.

### 9.2 Complete diff inspection

- Review the complete diff against the base branch, including new files, deleted files, lockfiles, migrations, configuration, CI files and test changes, not only the files the summary mentions.
- Check for changes outside the task scope, deleted or weakened tests, new dependencies, edited applied migrations and changes to instruction files (`AGENTS.md`, `CLAUDE.md`, skills).
- Check that framework and package APIs exist in the installed versions.
- Look for duplicated logic that existing code already provides.

### 9.3 AI-assisted review

- Authors SHOULD run an AI self-review on both perspectives before requesting human review, and resolve or explain each finding.
- AI review MAY be used to support human reviewers. Its findings are input, not approval.
- AI review MUST NOT replace the required human approval (§2).

### 9.4 Human review requirements

- The human reviewer MUST be someone other than the author.
- Changes to authentication, authorization, payments, personal data, database schema, infrastructure or CI SHOULD be reviewed by a technical lead or security reviewer, whether AI-generated or not.
- Reviewers MAY ask the author to explain any part of the change. If the author cannot explain it, the change is not ready.
- Very large AI-generated PRs SHOULD be split before review. Reviewers MAY decline to review a PR that is too large to review properly.

## 10. Final review checklist

Before merge, in addition to the reviewer checklist in §7:

- [ ] The PR follows the rules in §2 and uses the template in §6, with the related task linked.
- [ ] The branch name follows §3, and commit messages follow §4 and pass commitlint.
- [ ] At least one human other than the author has approved (§2, §9.4).
- [ ] AI-assisted changes were reviewed from both perspectives in §9.1, on the complete diff (§9.2).
- [ ] Blocking comments are resolved and required CI checks pass (§8).
- [ ] The merge strategy follows §8 and the main branch stays deployable.
