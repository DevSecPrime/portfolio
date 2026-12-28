# Database 03. Migrations & Indexing

> **Status:** Standard · **Applies to:** Database, operations · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `database/02-schema-design.md`, `database/04-transactions-and-concurrency.md`, `project-management/03-deployment-workflow.md`

## 1. Migration rules

- Every schema change MUST be represented by a version-controlled migration.
- Production schema MUST NOT be changed manually.
- Migrations MUST be reviewed and tested before release.
- Migration history MUST be consistent across environments.
- Do not edit a migration that has already been applied to a shared or production environment; create a new migration instead.
- Destructive changes require explicit approval, a recovery plan and a deployment sequence.

## 2. Safe migration approach

Prefer an expand-and-contract rollout for changes that need application compatibility.

Example: rename a column.

1. Add the new column.
2. Deploy code that writes both old and new columns (or uses a compatibility layer).
3. Backfill existing rows in controlled batches.
4. Deploy code that reads the new column.
5. Verify no old code depends on the old column.
6. Remove the old column in a later release.

Do not combine a breaking schema change and incompatible application release in one risky step unless downtime and recovery are explicitly accepted.

## 3. Migration review

Review:
- Locking and table rewrite risk.
- Runtime on realistic data volume.
- Nullability and default behavior.
- Data backfill correctness.
- Foreign key validation cost.
- Rollback or forward-fix plan.
- Compatibility with currently running application versions.
- Backup and restore readiness.

For large tables, prefer batched backfills and database-specific online techniques where appropriate.

On PostgreSQL, migrations that take strong locks (adding constraints, altering columns) SHOULD set a short `lock_timeout` so a migration waiting behind a long query fails and can be retried, instead of queuing all application traffic behind it. Create indexes on large live tables with `CREATE INDEX CONCURRENTLY`, which cannot run inside a transaction block; check how your migration tool handles that. Transaction and locking rules for application code are in `database/04-transactions-and-concurrency.md`.

## 4. Rollback strategy

Not every migration is safely reversible. For destructive or data-transforming changes:
- Define whether rollback is possible.
- Preserve data or backup before destructive work.
- Prefer a forward-fix plan when reversing would lose data.
- Document the exact operational steps.
- Never promise rollback without testing it.

## 5. Indexing process

1. Identify a slow or high-volume query.
2. Capture the query and representative parameters.
3. Inspect the query plan.
4. Add or adjust an index based on the plan.
5. Measure read improvement and write/storage cost.
6. Monitor after deployment.

Use `EXPLAIN (ANALYZE, BUFFERS)` in a safe environment. `ANALYZE` executes the query; do not run expensive or mutating statements casually on production.

## 6. Index considerations

- B-tree is the default for equality, range and ordering use cases.
- GIN may suit arrays, JSONB and full-text search.
- GiST or other index types may suit specialized range/geospatial operators.
- Composite index column order matters.
- Partial indexes can reduce size when queries target a stable subset.
- Avoid duplicate or unused indexes.
- Indexes slow writes and consume storage.

Choose index types based on PostgreSQL operator support and measured query patterns.

## 7. Data seeding

- Separate deterministic reference data from test fixtures.
- Seed scripts MUST be safe to rerun or clearly documented as one-time.
- Never seed default production credentials or known passwords.
- Production seed operations require review and controlled execution.

## 8. Backup and restore

- Define backup frequency and retention from business RPO/RTO.
- Encrypt and restrict backup access.
- Test restore to a separate environment periodically.
- Verify restored data and application compatibility.
- Document point-in-time recovery if supported and required.

## 9. Release checklist

- [ ] Migration is committed and reviewed.
- [ ] Migration tested against representative data.
- [ ] Locking and execution time considered.
- [ ] Application compatibility plan defined.
- [ ] Backfill is bounded and observable.
- [ ] Rollback or forward-fix plan documented.
- [ ] Backup/restore readiness verified.
- [ ] Post-deploy schema and application health checked.
