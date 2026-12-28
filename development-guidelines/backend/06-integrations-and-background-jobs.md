# Backend 06. Integrations & Background Jobs

> **Status:** Standard · **Applies to:** Backend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `02-system-architecture.md`, `backend/05-business-logic.md`, `database/04-transactions-and-concurrency.md`, `engineering/02-security-guidelines.md`, `engineering/09-observability.md`

## 1. Purpose and scope

This document covers work that leaves the request–response cycle: calls to third-party APIs, incoming webhooks, queues, background jobs and scheduled tasks. The architecture-level rules are in `02-system-architecture.md` §6 and §9, and the domain rules in `backend/05-business-logic.md` §5 and §6. This document is the detailed implementation standard for both.

No queue or broker is mandatory. Start with the simplest mechanism that meets the reliability need (§4.1).

## 2. Outbound integrations (calling third-party APIs)

### 2.1 Structure

- Each provider MUST sit behind one adapter (for example `PaymentsGateway`, `EmailSender`) owned by one module. Domain code depends on the adapter's interface, never on the provider SDK.
- Provider DTOs and SDK types MUST NOT leak into domain entities, API responses or database schemas. Map them at the adapter boundary.
- Credentials MUST come from configuration or a secrets manager (`01-project-standards.md` §7), with separate credentials per environment. Use the provider's sandbox outside production.
- Validate provider responses at runtime. Treat them as untrusted input.

### 2.2 Timeouts, retries and failure

| Control | Rule |
|---|---|
| Timeouts | Every outbound call MUST set a connection and a response timeout. No call may wait indefinitely |
| Retries | Retry only transient failures (network errors, `429`, `502`, `503`, `504`) and only when the operation is idempotent or carries an idempotency key. Use bounded exponential backoff with jitter; honor `Retry-After` |
| Non-retryable errors | `4xx` responses other than `408` and `429` are not retried; map them to a domain error |
| Circuit breaking | SHOULD stop calling a provider that is failing repeatedly, and fail fast or degrade, when its failure would otherwise exhaust threads, connections or rate limits |
| Rate limits | Respect provider limits; queue bulk work instead of bursting |

- Slow or unreliable calls SHOULD move to a background job (§4) so the user request does not wait on the provider.
- Record the provider's reference ID with the local record for reconciliation and support.

### 2.3 Reconciliation

For money, orders and other records where the provider holds the truth, a scheduled reconciliation job SHOULD compare local and provider state and report mismatches. Webhooks can be lost; reconciliation is the safety net.

## 3. Inbound webhooks

- MUST verify the signature with the provider's documented method before parsing or trusting the body. Use the raw request body and a constant-time comparison.
- MUST reject stale deliveries when the provider sends a timestamp, to limit replay.
- MUST deduplicate on the provider's event ID with a unique constraint (`database/04-transactions-and-concurrency.md` §7). Providers deliver at least once.
- SHOULD acknowledge quickly (`2xx`) after storing the event, then process it in a background job. Long processing causes provider timeouts and redelivery.
- MUST NOT assume delivery order. Check the current state before applying an event, or use the provider's sequence or timestamp fields.
- Webhook endpoints are public. Apply body size limits and rate limits, and do not return internal error details.

## 4. Background jobs

### 4.1 Choosing a mechanism

| Need | Suitable mechanism |
|---|---|
| Fire-and-forget work where loss is acceptable (non-critical notifications) | In-process async task, logged on failure |
| Reliable work that must not be lost, moderate volume | A database job table polled with `FOR UPDATE SKIP LOCKED`, or a Redis-backed queue library |
| Event must be published only if the business change committed | Transactional outbox: write the event to an outbox table in the same transaction, then publish it from a relay |
| High volume, fan-out to several consumers, cross-service events | A message broker chosen through an ADR |

Rules:
- Introduce a broker or new infrastructure only through an ADR (`02-system-architecture.md` §11).
- Do not use a queue for trivial work that can complete quickly and safely within the request.
- Do not dispatch a job or publish an event inside a database transaction that may still roll back. Use the outbox, or dispatch after commit.

### 4.2 Job design

- Jobs MUST be idempotent: running the same job twice MUST NOT duplicate side effects. Use idempotency keys or check state before acting.
- Job payloads SHOULD carry IDs, not full records. Load the current state when the job runs.
- Payloads MUST NOT contain secrets or unnecessary personal data. Queues and their dashboards are often less protected than the database.
- Jobs MUST carry the tenant ID and correlation ID, and validate tenant context before acting (`02-system-architecture.md` §7).
- Each job type MUST define a timeout, a retry limit with backoff, and what happens after the last failure.
- Record job status (pending, running, succeeded, failed) and the correlation ID so a job can be traced from the request that created it.

### 4.3 Failure handling

- Jobs that exhaust their retries MUST go to a dead-letter queue or a `failed` status that is visible on a dashboard or alert.
- There MUST be a documented way to inspect, replay or discard a failed job.
- A failing job MUST NOT block the rest of the queue indefinitely.
- Alert on queue age (oldest pending job) and failure rate, not only on errors (`engineering/09-observability.md` §5).

### 4.4 Scheduled tasks

- Scheduled tasks MUST run once per schedule even when several instances of the application run. Use the queue's scheduler, a lock (`database/04-transactions-and-concurrency.md` §6) or a single scheduler instance.
- Store schedules in code or configuration under version control, with times in UTC.
- Long scheduled tasks SHOULD process in batches and be safe to resume after interruption.

### 4.5 Workers and deployment

- Workers SHOULD run as a separate process from the API so heavy jobs cannot starve HTTP requests, and so they can be scaled separately.
- Workers MUST shut down gracefully: stop taking new jobs, finish or release the current one (`backend/01-nestjs-architecture.md` §10).
- Changes to a job's payload MUST stay compatible with jobs already queued by the previous release, or drain the queue first.

## 5. Testing

- Adapters MUST have contract or integration tests against the provider sandbox or a recorded fake. Unit tests use a fake of the adapter interface, not the SDK.
- Test timeout, retry and non-retryable error paths.
- Webhook handlers MUST be tested with valid, invalid and replayed signatures, and with duplicate deliveries.
- Job handlers MUST be tested for idempotency (run twice, assert one effect).

## 6. Review checklist

- [ ] Provider access is behind an adapter; SDK types do not leak into the domain.
- [ ] Every outbound call has timeouts; retries are bounded, use jitter and only target idempotent operations.
- [ ] Webhooks verify signatures, reject replays, deduplicate on event ID and process asynchronously.
- [ ] Jobs are idempotent, carry tenant and correlation IDs, and contain no secrets.
- [ ] Retry limits, dead-letter handling and a replay procedure exist.
- [ ] Events are published after commit or through an outbox.
- [ ] Scheduled tasks cannot run twice in parallel.
- [ ] Queue age and failure alerts are configured.
- [ ] New infrastructure (broker, queue service) has an ADR.
