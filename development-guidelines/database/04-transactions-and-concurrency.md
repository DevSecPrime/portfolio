# Database 04. Transactions & Concurrency

> **Status:** Standard · **Applies to:** Backend, database · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `database/01-database-architecture.md`, `backend/05-business-logic.md`, `backend/03-api-guidelines.md`, `backend/06-integrations-and-background-jobs.md`

## 1. Purpose

Concurrent requests, retries, workers and scheduled jobs all write to the same rows. This document defines how to keep data correct when they do. The short rules in `database/01-database-architecture.md` §8 and `backend/05-business-logic.md` §4 still apply; this document explains how to meet them on PostgreSQL, the default database.

Examples use PostgreSQL behavior. Prisma and TypeORM notes are in §8. Check the documentation for the installed ORM version before copying an API.

## 2. Choose the right protection

Start with the cheapest control that makes the invariant impossible to break, not merely unlikely.

| Risk | Default control | Section |
|---|---|---|
| Duplicate record (same email, same order number, same webhook event) | Unique constraint, then handle the violation | §3 |
| Value must stay within limits (stock ≥ 0, balance ≥ 0) | `CHECK` constraint plus a conditional `UPDATE` | §3, §5 |
| Lost update when two users edit the same record | Optimistic locking with a version column | §5 |
| Read-then-write on a hot row (seat booking, counters, wallet) | Row lock (`SELECT … FOR UPDATE`) or atomic `UPDATE` | §6 |
| Several rows must change together | One database transaction | §4 |
| Workers must not pick the same job | `FOR UPDATE SKIP LOCKED` | §6 |
| One process at a time for a task with no natural row to lock | Transaction-scoped advisory lock | §6 |
| A client retries a request | Idempotency key (`backend/03-api-guidelines.md` §6) | §7 |

Rules:
- Critical invariants MUST be enforced by the database (constraint, conditional write or lock). An application-level "check then insert" is not enough under concurrency.
- Do not raise the isolation level as the first fix. Prefer a constraint or an atomic statement.

## 3. Constraints first

- MUST add unique constraints for natural keys and deduplication keys (including tenant scope, `database/02-schema-design.md` §3).
- MUST catch unique violations (PostgreSQL SQLSTATE `23505`) and map them to a domain result such as "already exists" or HTTP `409`. Do not return a `500`.
- SHOULD use `INSERT … ON CONFLICT … DO NOTHING / DO UPDATE` for upserts instead of "select, then insert".
- SHOULD use `CHECK` constraints for simple invariants (non-negative amounts, allowed status values).

## 4. Transactions

### 4.1 Boundaries

- A transaction MUST wrap every set of writes that must succeed or fail together.
- Transactions MUST be short. They MUST NOT include external HTTP calls, emails, file uploads or waits for user input. Do the external work before the transaction, or after it through an outbox (`backend/06-integrations-and-background-jobs.md` §4).
- The transaction boundary SHOULD live in the application service that owns the use case, not in controllers or repositories.
- All statements of one transaction MUST use the same transaction client. Calling a repository that uses the global client inside a transaction silently runs outside it.

### 4.2 Isolation levels (PostgreSQL)

| Level | Behavior | Use when |
|---|---|---|
| Read Committed (default) | Each statement sees data committed before it started | Default for almost all work, combined with constraints, atomic updates and row locks |
| Repeatable Read | The whole transaction sees one snapshot; a conflicting concurrent update fails with `40001` | Consistent multi-query reads (reports, exports) or read-then-write that must fail on change |
| Serializable | Transactions behave as if run one at a time; conflicts fail with `40001` | Complex invariants across many rows that constraints and locks cannot express |

- Repeatable Read and Serializable MUST be paired with a retry (§4.3); without one, users see random failures.
- Record the reason for using a non-default level in the code next to the transaction.

### 4.3 Retries

Retry the **whole transaction**, never a single statement, when PostgreSQL reports:

| SQLSTATE | Meaning |
|---|---|
| `40001` | Serialization failure |
| `40P01` | Deadlock detected |

Rules:
- Retries MUST be bounded (for example 3 attempts) with a short randomized backoff.
- Retried code MUST NOT have side effects outside the database, which is another reason to keep external calls out of the transaction.
- Do not retry `23505` (unique violation) blindly; it is usually a real conflict.

### 4.4 Timeouts

- SHOULD set `statement_timeout` and `lock_timeout` for application connections so that one stuck query or lock cannot block the service. Values depend on the workload; document them.
- SHOULD set `idle_in_transaction_session_timeout` so an abandoned transaction releases its locks.
- Migrations need their own short `lock_timeout` (`database/03-migrations-and-indexing.md` §3).

## 5. Optimistic locking

Use optimistic locking when conflicts are rare and the user can retry, such as editing a profile or a document.

```sql
UPDATE orders
SET status = 'shipped', version = version + 1, updated_at = now()
WHERE id = $1 AND tenant_id = $2 AND version = $3;
-- 0 rows updated → someone else changed it; return 409 Conflict
```

- The client sends the version (or `ETag` / `If-Match`) it read. A mismatch MUST return `409 Conflict` (or `412 Precondition Failed` when using `If-Match`) with a message the UI can act on.
- For counters and stock, prefer a conditional atomic update over read-modify-write:

```sql
UPDATE products SET stock = stock - $2
WHERE id = $1 AND stock >= $2;
-- 0 rows → insufficient stock
```

## 6. Pessimistic locking

Use row locks when conflicts are frequent or a read decides what to write.

- `SELECT … FOR UPDATE` locks the selected rows until the transaction ends. Lock only the rows you will change, and lock them in a consistent order (for example by primary key) to avoid deadlocks.
- `FOR UPDATE NOWAIT` fails at once (`55P03`) instead of waiting. Use it when the user should see "busy, try again".
- `FOR UPDATE SKIP LOCKED` skips rows another transaction holds. Use it for job tables so several workers can claim work without blocking:

```sql
SELECT id FROM jobs
WHERE status = 'pending' AND run_at <= now()
ORDER BY run_at
LIMIT 10
FOR UPDATE SKIP LOCKED;
```

- Advisory locks serialize work that has no natural row. Prefer `pg_advisory_xact_lock(key)`, which releases at the end of the transaction. Session-level advisory locks do not work reliably behind a transaction-mode connection pooler (for example PgBouncer in transaction mode).
- Never hold a lock while waiting on anything outside the database.

## 7. Idempotency and duplicate delivery

- Requests that create money movement, orders or other high-impact records MUST use an idempotency key (`backend/03-api-guidelines.md` §6). Store the key with a unique constraint in the same transaction as the business write, so a retry finds the stored result instead of creating a second record.
- Webhook and queue consumers MUST deduplicate on the provider event ID or message ID with a unique constraint (`backend/06-integrations-and-background-jobs.md` §3).

## 8. ORM notes

These notes describe current documented APIs; verify them for the installed version.

**Prisma**
- `prisma.$transaction([...])` runs a batch of independent queries atomically. Use the interactive form `prisma.$transaction(async (tx) => { … }, { isolationLevel, timeout })` when later statements depend on earlier results, and use only `tx` inside it.
- Prisma has no built-in row-lock API. Use `updateMany` with a `version` condition for optimistic locking (check the returned `count`), or `$queryRaw` with `FOR UPDATE` for pessimistic locking.
- Unique violations surface as Prisma error `P2002`. Map them to a domain error.

**TypeORM**
- Use `dataSource.transaction(isolationLevel?, async (manager) => { … })` and perform every query through `manager`.
- `@VersionColumn()` supports optimistic locking; `setLock("pessimistic_write")` on a query builder issues `FOR UPDATE`.
- Unique violations surface as `QueryFailedError` with the driver code `23505`.

## 9. Testing concurrency

- Critical invariants (stock, balances, unique bookings, idempotent webhooks) MUST have an integration test that runs concurrent operations against a real PostgreSQL instance and asserts the invariant holds (`engineering/03-testing-guidelines.md` §4).
- Tests SHOULD cover the conflict path: the `409` response, the retry after `40001`, the duplicate webhook delivery.
- Mocked repositories cannot prove concurrency safety.

## 10. Review checklist

- [ ] Each critical invariant is enforced by a constraint, conditional write or lock, not only by application code.
- [ ] Transaction boundaries are in the owning service and contain no external calls.
- [ ] Every statement inside a transaction uses the transaction client.
- [ ] Non-default isolation levels are justified and retried on `40001` / `40P01`.
- [ ] Unique violations map to a domain error or `409`, not `500`.
- [ ] Locks are taken in a consistent order and held briefly.
- [ ] Idempotency keys and consumer deduplication are backed by unique constraints.
- [ ] Concurrency tests exist for critical invariants.
