# Database 01. Database Architecture

> **Status:** Standard · **Applies to:** Database, backend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `database/02-schema-design.md`, `database/03-migrations-and-indexing.md`, `database/04-transactions-and-concurrency.md`

## 1. Default choice

PostgreSQL is the default database for relational application data. Choose another database only when its data model or operational characteristics provide a clear advantage, and record the decision in an ADR.

## 2. Database ownership

- NestJS owns database access.
- Next.js MUST NOT connect directly to the application database.
- Each service/module SHOULD access data through an explicit persistence boundary.
- Database credentials MUST use least-privilege roles.
- Production access MUST be restricted and auditable.

## 3. Data modeling approach

Start with business concepts and access patterns:
1. Identify entities and their lifecycle.
2. Identify ownership and tenancy.
3. Define relationships and cardinality.
4. Identify invariants and uniqueness requirements.
5. Identify common queries and reporting needs.
6. Define retention, deletion and audit needs.
7. Select types and constraints.

Do not design tables only from screen forms. The database model represents business data and integrity, not the UI.

## 4. Relational design

Use:
- Primary keys for stable row identity.
- Foreign keys for referential integrity.
- Unique constraints for uniqueness rules.
- Check constraints for simple data invariants.
- Not-null constraints for required fields.
- Explicit junction tables for many-to-many relations with attributes.

Normalize by default to reduce update anomalies. Denormalize only for a measured read-performance or reporting requirement, and document how consistency is maintained.

## 5. IDs

Choose one ID strategy per project or clearly defined data boundary:
- UUID/UUIDv7 for distributed generation and reduced predictability.
- Bigint identity for compact sequential internal keys.
- Public opaque IDs where exposing sequential identifiers creates enumeration or product concerns.

Do not treat an unguessable ID as authorization. Always check access rights.

## 6. Timestamps and deletion

- Use UTC timestamps for instants.
- Define whether `created_at` and `updated_at` are required.
- Use soft deletion only when restore, audit or retention requirements justify it.
- Define how soft-deleted rows behave in uniqueness, foreign keys and queries.
- Define data retention and hard-deletion workflows.

## 7. Multi-tenancy

Choose and document the tenancy model:
- Shared tables with `tenant_id`.
- Separate schemas.
- Separate databases.

For shared tables:
- Include tenant scope in relevant unique constraints and indexes.
- Scope every read, update and delete by tenant.
- Consider PostgreSQL row-level security only with a tested connection/session strategy.
- Test cross-tenant access explicitly.

## 8. Data access and transactions

- Use parameterized queries or safe ORM query APIs.
- Select only required columns.
- Bound list queries with pagination.
- Avoid N+1 queries.
- Use transactions for atomic multi-row operations.
- Use optimistic locking or explicit locks for concurrent updates where needed.
- Do not keep transactions open while waiting for external providers.

Isolation levels, locking, retries and ORM transaction patterns: `database/04-transactions-and-concurrency.md`.

## 9. Backups and recovery

Production MUST have:
- Automated backups.
- Defined retention.
- Encryption in transit and at rest where supported.
- Restricted backup access.
- A documented restore procedure.
- Periodic restore tests.
- Recovery Point Objective (RPO) and Recovery Time Objective (RTO) appropriate to business needs.

A backup is not proven until restore has been tested.

## 10. Database architecture checklist

- [ ] Database choice is justified.
- [ ] Ownership and access boundaries are clear.
- [ ] Entities and relationships reflect business concepts.
- [ ] Constraints enforce important invariants.
- [ ] Tenant isolation is designed and tested.
- [ ] Query patterns and transaction boundaries are understood.
- [ ] Retention and deletion are defined.
- [ ] Backups and restore tests are in place.
