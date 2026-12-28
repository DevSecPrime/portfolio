# Project Management 03. Deployment Workflow

> **Status:** Standard · **Applies to:** All projects, operations · **Owner:** Technical lead with release owner · **Last reviewed:** 2026-12-16
>
> **Related:** `database/03-migrations-and-indexing.md`, `engineering/09-observability.md`, `project-management/01-development-lifecycle.md`

## 1. Purpose

Define a controlled, repeatable and auditable process for releasing frontend, backend, database and infrastructure changes.

Production deployment MUST be performed through an approved process. Manual emergency actions require an incident record and follow-up documentation.

This document implements release stages from `project-management/01-development-lifecycle.md` and MUST satisfy the security release gate in `engineering/02-security-guidelines.md` (§13).

## 2. Environments

| Environment | Purpose | Deployment source |
|---|---|---|
| Local | Developer implementation | Developer branch |
| CI / Test | Automated validation | Pull request commit |
| Staging | Release candidate and UAT | Approved release candidate |
| Production | Live application | Approved release artifact |

Rules:
- Environments MUST have separate configuration and credentials.
- Production data MUST NOT be copied into lower environments without approval and masking.
- Staging SHOULD be production-like for important runtime and integration behavior.
- Deploy the same built artifact through environments where the platform supports artifact promotion.

## 3. Release ownership

Every release MUST identify:
- Release owner.
- Version or commit SHA.
- Included changes and linked tasks.
- Target environment.
- Database migration impact.
- Required environment/configuration changes.
- Verification owner.
- Rollback or forward-fix plan.
- Approval authority.

## 4. Pre-deployment requirements

Before deployment:
- [ ] Pull requests are merged through the approved review process (`engineering/04-code-review.md`).
- [ ] Commits on the release branch follow Conventional Commits; the same lint/format checks ran locally via Husky (`engineering/06-eslint-prettier-husky-git.md`).
- [ ] Required CI checks pass (must match hook commands where applicable).
- [ ] No unresolved **critical** security vulnerability or known authorization bypass (`engineering/02-security-guidelines.md` §13).
- [ ] Frontend and backend builds pass.
- [ ] Relevant automated tests pass.
- [ ] Security/dependency checks meet project policy.
- [ ] Release notes and change list are prepared.
- [ ] Environment variables and secrets are verified.
- [ ] Database migrations are reviewed and ordered.
- [ ] Backup/recovery readiness is confirmed for risky data changes.
- [ ] External integrations and provider settings are verified.
- [ ] Monitoring and alerting are available.
- [ ] Rollback or forward-fix plan is documented.
- [ ] Required business/technical approvals are recorded.
- [ ] Public marketing changes pass `frontend/06-public-pages-seo-geo-aeo.md` checklist when indexable routes ship.

## 5. CI pipeline

A typical CI pipeline:

```text
Pull Request
    |
    v
Install locked dependencies
    |
    v
Format / Lint
    |
    v
Type Check
    |
    v
Unit Tests
    |
    v
Integration / API Tests
    |
    v
Security / Dependency Checks
    |
    v
Build Frontend + Backend
    |
    v
Review and Approval
    |
    v
Merge
```

Required checks MUST be configured as branch protection rules. A green local build does not replace CI evidence.

Developers SHOULD rely on Husky `pre-commit` and `commit-msg` hooks so failed lint/format or invalid commit messages are caught before push; CI remains the authority for merge.

## 6. Versioning and release notes

- Tag releases with a documented scheme (semantic versioning `MAJOR.MINOR.PATCH` is recommended).
- **MAJOR:** breaking API or incompatible schema/application changes.
- **MINOR:** backward-compatible features.
- **PATCH:** backward-compatible fixes.
- Release notes MUST list user-visible changes and link tasks or pull requests.
- Breaking API changes MUST follow `backend/03-api-guidelines.md` versioning and coordinated frontend rollout.

## 7. Deployment sequence

The exact sequence depends on architecture and compatibility, but a typical release is:

1. Confirm release approval and target commit.
2. Verify backups and operational readiness where required.
3. Apply backward-compatible database migrations.
4. Deploy backend services.
5. Verify backend health and critical API behavior.
6. Deploy the Next.js application.
7. Run smoke tests and critical user workflows.
8. Verify logs, metrics, queues and external integrations.
9. Confirm release status with the release owner.
10. Record deployment version, time, operator and outcome.

For tightly coupled deployments, use a coordinated release plan. Do not assume every system must always deploy in this exact order.

### Hotfix and emergency releases

Use when production has a **P0** defect or active security issue (`project-management/02-task-management.md`):

1. Branch from the production release tag or `main` using `hotfix/<short-description>` (`engineering/04-code-review.md`).
2. Implement the minimum fix with tests; still pass lint, type-check, CI and review (expedited approval by release owner).
3. Deploy through the same pipeline when possible; document any approved process exception.
4. Record an incident or hotfix entry; complete smoke tests and heightened monitoring.
5. Back-merge to `main` so the fix is not lost on the next release.

Do not skip security or data-safety review for authorization, migrations or credential changes, even in an emergency.

## 8. Database deployment safety

- Prefer backward-compatible expand-and-contract migrations.
- Do not drop or rename columns while old application instances may still use them.
- Run long backfills in controlled batches.
- Review lock impact and expected execution time.
- Do not run destructive production SQL without approval and a recovery plan.
- Confirm application compatibility before removing legacy schema.
- Record migration success and any manual operational action.

## 9. Smoke testing

After deployment, verify at least:
- Application is reachable over HTTPS.
- Health/readiness endpoints are healthy.
- Authentication works.
- A critical read workflow works.
- A critical write workflow works in a safe, approved way.
- Role/permission boundaries still work.
- Database connectivity is healthy.
- Background jobs and integrations are operating.
- No unexpected error spike is present.

Smoke tests MUST avoid creating harmful real-world side effects. Use safe test accounts or controlled transactions.

## 10. Rollback and recovery

A rollback plan MUST state:
- Trigger conditions.
- Decision owner.
- Application version to restore.
- Database compatibility constraints.
- Whether migrations can be reversed safely.
- Data recovery steps.
- External side effects that cannot be rolled back.
- Verification steps after recovery.

Important rules:
- Application rollback is not always safe after a destructive schema change.
- Prefer forward fixes when reverting would lose or corrupt data.
- Do not claim a rollback is available unless it has been considered and tested.
- Preserve relevant logs and deployment records during incidents.

## 11. Feature flags and gradual rollout

Use feature flags or gradual rollout when:
- A feature has high user or operational impact.
- A migration requires compatibility across versions.
- A release needs staged exposure.
- A quick disable path reduces risk.

Rules:
- Flags MUST have an owner and removal plan.
- Secure features MUST NOT rely on hidden UI flags for authorization.
- Test both enabled and disabled behavior.
- Remove stale flags after rollout is complete.

## 12. Monitoring after release

Monitor:
- Availability and health.
- Request latency and error rates.
- Frontend errors and Web Vitals where relevant.
- Database connections, slow queries and resource use.
- Queue depth, retries and failed jobs.
- External provider failures.
- Security alerts.

What to measure and how alerts are set up: `engineering/09-observability.md` §5.

Define a release observation window based on risk. High-impact releases require closer monitoring and an identified on-call or response owner.

## 13. Incident handling

If a release causes a serious issue, also follow `engineering/02-security-guidelines.md` (§12 Incident response) for security and data events:
1. Declare and record the incident.
2. Assign an incident lead.
3. Assess user, data and security impact.
4. Stop rollout or disable the affected feature if safe.
5. Choose rollback or forward fix based on data and schema compatibility.
6. Communicate status to stakeholders.
7. Verify service recovery.
8. Complete a blameless post-incident review with corrective actions.

Security or data incidents MUST follow the organization's incident response and notification requirements.

## 14. Release record template

```md
# Release: vX.Y.Z
- Date/time:
- Release owner:
- Commit / artifact:
- Environment:

## Included changes
- Task / PR links:

## Migrations
- Migration names:
- Execution result:
- Compatibility notes:

## Configuration
- New or changed variables:
- Secret changes (never include secret values):

## Verification
- CI:
- Smoke tests:
- Monitoring:

## Recovery
- Rollback / forward-fix plan:
- Decision owner:

## Outcome
- Success / failed / partial:
- Follow-up actions:
```

## 15. Deployment completion checklist

- [ ] Approved artifact and release scope confirmed.
- [ ] CI and required tests passed.
- [ ] Environment configuration verified.
- [ ] Migrations reviewed and applied safely.
- [ ] Backend and frontend deployed.
- [ ] Health checks and smoke tests passed.
- [ ] Logs, metrics and integrations checked.
- [ ] Rollback/forward-fix readiness understood.
- [ ] Release record completed.
- [ ] Follow-up issues assigned.
- [ ] Hotfix/incident back-merge completed when applicable.
