# Backend 05. Business Logic

> **Status:** Standard · **Applies to:** Backend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `database/04-transactions-and-concurrency.md`, `backend/06-integrations-and-background-jobs.md`, `backend/02-module-structure.md`

## 1. Ownership

Business rules MUST have one authoritative implementation on the backend. The frontend may display or pre-check rules for usability, but the backend MUST revalidate them before changing data.

## 2. Use-case design

A use case should:
1. Receive validated input and authenticated actor context.
2. Load the required domain data.
3. Check business rules and permissions.
4. Apply state changes.
5. Persist changes atomically where required.
6. Trigger follow-up work after successful persistence.
7. Return an intentional response model.

Keep use cases focused. Split workflows when separate responsibilities or transaction boundaries exist.

## 3. Validation categories

- Transport validation: shape, type, format and size of request input.
- Business validation: whether the operation is allowed in the current business state.
- Data integrity: constraints enforced by the database.

All three may be required. A DTO passing validation does not mean the business operation is valid.

## 4. Transactions

Use a database transaction when multiple database changes must succeed or fail together.

Rules (details, isolation levels, locking and retries in `database/04-transactions-and-concurrency.md`):
- Keep transactions as short as possible.
- Do not make slow external HTTP calls inside a database transaction.
- Use appropriate isolation and locking for concurrent workflows.
- Handle unique-constraint and concurrency conflicts explicitly.
- Do not assume application-level checks prevent race conditions; enforce critical invariants in the database too.

## 5. External integrations

Domain logic MUST reach a provider only through an adapter, so provider SDK types and failures stay outside business rules. The full rules for adapters, timeouts, retries, circuit breaking, reconciliation and webhooks are in `backend/06-integrations-and-background-jobs.md` §2–§3.

From the use case's point of view:
- Decide what the business outcome is when the provider fails or times out (reject, queue for later, or degrade), and make it explicit in the code.
- Store provider reference IDs and safe status details with the local record for reconciliation.

## 6. Events and background work

Use events or queues for non-immediate work such as emails, notifications, exports and media processing. Persist the business change before dispatching a follow-up event (use case step 6, §2). Mechanism choice, the outbox pattern, idempotent consumers, retry limits, dead-letter handling and replay are defined in `backend/06-integrations-and-background-jobs.md` §4.

## 7. Audit trail

For sensitive or business-critical actions, record:
- Actor identity.
- Action and target.
- Timestamp.
- Outcome.
- Correlation/request ID.
- Relevant before/after values, minimized to what is necessary.

Audit logs MUST be access-controlled and protected from casual modification. Do not store passwords, tokens or unnecessary sensitive values in audit records.

## 8. Money and quantities

- Never use floating-point arithmetic for financial amounts.
- Store monetary values using an appropriate decimal type or integer minor units with a defined currency.
- Define rounding rules and currency precision.
- Validate quantity, unit and currency combinations.
- Record immutable transaction facts where auditability is required.

## 9. Time and dates

- Store instants in UTC using an appropriate timestamp type.
- Store a timezone identifier when future local-time behavior matters.
- Distinguish date-only values from timestamps.
- Do not assume every day is 24 hours in a local timezone.
- Test daylight-saving transitions when relevant.

## 10. Business logic review checklist

- [ ] Rule has one backend owner.
- [ ] Actor and resource permissions are checked.
- [ ] Business state transitions are explicit.
- [ ] Database invariants are enforced.
- [ ] Transactions are correctly scoped.
- [ ] External calls have timeout/retry/idempotency behavior.
- [ ] Webhooks are authenticated and replay-safe.
- [ ] Background consumers are idempotent.
- [ ] Audit requirements are met.
- [ ] Money and time are modeled correctly.
