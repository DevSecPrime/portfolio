# Database 02. Schema Design

> **Status:** Standard · **Applies to:** Database · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `database/01-database-architecture.md`, `database/03-migrations-and-indexing.md`

## 1. Naming conventions

Use one naming convention throughout the database.

| Item | Convention | Example |
|---|---|---|
| Tables | snake_case, plural | `users` |
| Columns | snake_case | `first_name` |
| Primary key | `id` | `id` |
| Foreign key | `<singular_table>_id` | `user_id` |
| Index | `idx_<table>_<columns>` | `idx_users_email` |
| Unique constraint | `uq_<table>_<columns>` | `uq_users_email` |
| Check constraint | `ck_<table>_<purpose>` | `ck_orders_total_positive` |

Use the ORM's naming configuration consistently. Avoid mixed singular/plural or camelCase/snake_case conventions.

## 2. Column design

- Choose the narrowest appropriate semantic type, not merely the smallest storage type.
- Use `NOT NULL` unless absence is a valid business state.
- Distinguish unknown, not applicable and empty values.
- Define defaults intentionally; do not use defaults to hide missing application behavior.
- Use `numeric/decimal` or integer minor units for money, never floating point.
- Use appropriate timestamp types and UTC conventions.
- Store structured JSON only when the data is genuinely variable or document-like; do not use JSON to avoid modeling stable relational data.

## 3. Keys and constraints

Every table MUST have a primary key unless a justified special case exists.

Use:
- Foreign keys for relationships.
- Unique constraints for business uniqueness.
- Check constraints for simple invariants.
- Exclusion constraints where appropriate for overlapping ranges.
- NOT NULL for required values.

Application validation improves messages but does not replace database constraints for critical invariants.

## 4. Relationships

### One-to-many

```sql
CREATE TABLE users (
  id uuid PRIMARY KEY,
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE projects (
  id uuid PRIMARY KEY,
  owner_id uuid NOT NULL REFERENCES users(id),
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
```

### Many-to-many

```sql
CREATE TABLE roles (
  id uuid PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE user_roles (
  user_id uuid NOT NULL REFERENCES users(id),
  role_id uuid NOT NULL REFERENCES roles(id),
  assigned_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, role_id)
);
```

If the junction has its own lifecycle or is referenced by other records, a separate surrogate ID may be appropriate.

## 5. Index design

- Index columns used frequently in selective filters, joins and ordering.
- Consider composite indexes in the order that matches query predicates and sort patterns.
- Index foreign keys when query patterns require it; PostgreSQL does not automatically index referencing columns.
- Use partial indexes for well-defined subsets when beneficial.
- Do not index every column.
- Review index write cost and storage.
- Validate choices with `EXPLAIN (ANALYZE, BUFFERS)` in a safe environment using representative data.

## 6. Tenant-aware schema example

```sql
CREATE TABLE tenants (
  id uuid PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE tenant_users (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL REFERENCES tenants(id),
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_tenant_users_tenant_email UNIQUE (tenant_id, email)
);

CREATE INDEX idx_tenant_users_tenant
  ON tenant_users (tenant_id);
```

The application MUST still scope queries and authorize access. A tenant column alone does not provide isolation.

## 7. Sensitive data

- Minimize collection and retention.
- Encrypt sensitive fields only when there is a defined threat and key-management design.
- Store password hashes, not passwords.
- Do not store card verification codes or prohibited payment data.
- Mask sensitive values in logs and lower environments.
- Restrict access to sensitive columns and tables.

## 8. Schema review checklist

- [ ] Tables represent stable business concepts.
- [ ] Naming is consistent.
- [ ] Primary and foreign keys are defined.
- [ ] Uniqueness and check constraints exist where required.
- [ ] Nullability and defaults are intentional.
- [ ] Money and timestamps use correct types.
- [ ] Tenant boundaries are reflected in constraints and indexes.
- [ ] Indexes match real query patterns.
- [ ] Sensitive data is minimized and protected.
