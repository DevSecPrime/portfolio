# Engineering 09. Logging, Monitoring & Observability

> **Status:** Standard · **Applies to:** Backend, frontend, operations · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `02-system-architecture.md`, `engineering/02-security-guidelines.md`, `backend/01-nestjs-architecture.md`, `project-management/03-deployment-workflow.md`

## 1. Purpose and scope

A service is not production-ready if the team cannot tell whether it is working, why it failed or which user was affected. This document is the detailed standard behind the observability baseline in `02-system-architecture.md` §10. Privacy rules for logs are in `engineering/02-security-guidelines.md` §9 and are not repeated here; they apply to everything below.

Tooling (log platform, APM, error tracker) is a project decision. **OpenTelemetry** is the recommended vendor-neutral way to produce traces and metrics, but it is not mandatory for small services.

## 2. Structured logging

- Server logs MUST be structured (JSON) and written to standard output. The platform collects them; the application does not manage log files.
- Every log entry MUST include: `timestamp` (UTC, ISO 8601), `level`, `service`, `environment`, `message`, and `correlationId` when a request or job is in scope.
- Entries SHOULD include, when known: `tenantId`, `userId` (an internal ID, never an email), `route` or `jobName`, `durationMs`, `statusCode`, `errorCode`.
- Use a logging library with level control. `console.log` is not allowed in application code (`engineering/06-eslint-prettier-husky-git.md` §3).
- Messages SHOULD be stable strings with variable data in fields (`"payment captured"` with `{ orderId }`), so they can be searched and counted.

### 2.1 Log levels

| Level | Use for | Example |
|---|---|---|
| `error` | A failure that needs attention; the operation did not complete | Unhandled exception, provider call failed after all retries |
| `warn` | Something unexpected that was handled, or a degraded state | Retry attempt, fallback used, slow query over threshold |
| `info` | Significant business or lifecycle events | Service started, order placed, job completed |
| `debug` | Diagnostic detail for development | Request payload shapes, decision branches |

Rules:
- Production runs at `info` by default. `debug` MAY be enabled temporarily and selectively.
- Log an error **once**, at the boundary that handles it (`engineering/01-coding-standards.md` §5). Do not log and rethrow at every layer.
- Expected business outcomes (validation failure, "not found") are not `error`.
- Sensitive values MUST be redacted by the logger configuration (for example by key name: `password`, `token`, `authorization`, `cookie`), not left to each call site.

## 3. Correlation and tracing

- Every incoming request MUST get a correlation ID: reuse a trusted incoming header (such as W3C `traceparent` or `X-Request-Id` from your own edge) or generate one.
- Return the correlation ID in a response header and include it in error responses, so support can find the logs (`backend/03-api-guidelines.md` §4).
- Propagate the ID to outbound HTTP calls, queued jobs and events (`backend/06-integrations-and-background-jobs.md` §4.2).
- In NestJS, set the ID in middleware and keep it in async context (for example `AsyncLocalStorage`) so loggers pick it up without passing it through every function.
- Services that call each other SHOULD use distributed tracing with spans for inbound requests, database queries and outbound calls.

## 4. Errors

- Production MUST have error tracking for backend and frontend (for example an error-monitoring service), with release version and environment tagged on every event.
- Frontend error tracking MUST NOT capture form values, tokens or personal data; configure scrubbing before enabling session replay or breadcrumbs.
- Upload source maps to the error tracker privately; do not serve them publicly unless the project decides to.
- New error types after a release SHOULD be reviewed during the release observation window (`project-management/03-deployment-workflow.md` §12).

## 5. Metrics and alerts

### 5.1 What to measure

| Area | Minimum metrics |
|---|---|
| HTTP APIs | Request rate, error rate (`5xx`), latency percentiles (p50, p95, p99) per route |
| Database | Connection pool usage, slow queries, lock waits, replication lag if used |
| Background jobs | Queue depth, age of oldest job, failure and retry rate, processing time |
| External providers | Call rate, error rate and latency per provider |
| Frontend | Core Web Vitals (LCP, INP, CLS) from real users, JavaScript error rate |
| Business | A small set of key events (sign-ups, orders, payments) to catch silent failures |

### 5.2 Service levels

- Each production service SHOULD define service level objectives (SLOs) for availability and latency on its critical user journeys, agreed with the product owner.
- Alerts SHOULD be based on user impact (error rate, latency against the SLO, queue age) rather than raw resource use.

### 5.3 Alert rules

- Every alert MUST have an owner, a severity and a runbook link explaining what to check first.
- Alerts that fire without needing action MUST be tuned or removed. Noisy alerts get ignored.
- Health checks: expose liveness and readiness separately (`backend/01-nestjs-architecture.md` §10). Readiness checks dependencies the service cannot work without; liveness does not.

## 6. Audit logs

Audit logs record who did what to which record, for security and compliance (`backend/05-business-logic.md` §7). They are not the same as application logs:

| | Application logs | Audit logs |
|---|---|---|
| Purpose | Operate and debug the service | Prove who did what |
| Storage | Log platform, short retention | Database table or append-only store, retention set by policy |
| Who reads | Engineers | Security, compliance, support, sometimes customers |
| Can be sampled or dropped | Yes | No |

## 7. Cost and retention

- Define log retention per environment. Keep production logs long enough for incident investigation and as required by policy, and no longer.
- Do not log full request or response bodies by default. Sample high-volume `debug` or trace data.

## 8. Review checklist

- [ ] Logs are structured JSON with timestamp, level, service, environment and correlation ID.
- [ ] Sensitive fields are redacted by logger configuration.
- [ ] Errors are logged once at the handling boundary; expected outcomes are not `error`.
- [ ] Correlation IDs propagate to responses, outbound calls and jobs.
- [ ] Error tracking is configured with release and environment tags and data scrubbing.
- [ ] Rate, errors and latency are measured for APIs; queue age and failures for jobs.
- [ ] Alerts have owners, severities and runbooks.
- [ ] Liveness and readiness checks are separate.
