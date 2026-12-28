# Engineering 10. Performance & Scalability

> **Status:** Standard · **Applies to:** Frontend, backend, database · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `01-project-standards.md`, `02-system-architecture.md`, `frontend/01-nextjs-architecture.md`, `database/03-migrations-and-indexing.md`, `engineering/09-observability.md`

## 1. Purpose and scope

This document sets how performance targets are defined, measured and protected, and how services are built so they can scale. Framework-specific techniques stay in their own documents (`frontend/01-nextjs-architecture.md` §8, `frontend/03-component-guidelines.md` §8, `database/03-migrations-and-indexing.md` §5–§6); this document links them into one process.

The core rule comes from `01-project-standards.md` §2: measure before optimizing. Performance work without a baseline measurement and a target is not accepted.

## 2. Performance budgets

Each project MUST record performance targets at kickoff (`01-project-standards.md` §4), based on expected traffic and data volume. Start from these defaults and adjust:

| Area | Default target | Measured with |
|---|---|---|
| Core Web Vitals (public and key app pages) | "Good" thresholds at p75 of real users: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 | Real-user monitoring; lab tools only for diagnosis |
| API read endpoints | p95 under 300 ms at expected load | APM or server metrics (`engineering/09-observability.md` §5) |
| API write endpoints | p95 under 500 ms; slower work moves to a job | APM or server metrics |
| Database queries in request paths | No query over 100 ms at production data volume without a documented reason | Slow query log, `EXPLAIN (ANALYZE, BUFFERS)` |
| JavaScript per route | A per-route budget agreed by the team; growth reviewed in PRs | Build output, bundle analyzer |

Rules:
- Targets MUST be written down and owned. A target nobody measures is not a target.
- A change that knowingly breaks a budget MUST say so in the PR and get technical lead approval.

## 3. Designing for performance

- Bound everything: list endpoints paginate (`backend/03-api-guidelines.md` §5), queries select only needed columns, uploads and request bodies have size limits.
- Avoid N+1 queries. Load related data in one query or a batch.
- Move slow work (emails, exports, image processing, provider calls) out of the request into background jobs (`backend/06-integrations-and-background-jobs.md` §4).
- Prefer server rendering and static generation where the data allows it; send less JavaScript to the browser (`frontend/01-nextjs-architecture.md` §2).
- Add caching only for a measured need, with the documented key, TTL and invalidation required by `02-system-architecture.md` §8.
- Set timeouts on every outbound call so a slow dependency cannot exhaust the service.

## 4. Scalability

- Application instances MUST be stateless: no sessions, uploads or job state in process memory or on local disk. Store them in the database, cache or object storage.
- Size database connection pools against the database's connection limit across **all** instances and workers. Use a connection pooler when instance counts grow.
- Scheduled tasks and workers MUST be safe with several instances running (`backend/06-integrations-and-background-jobs.md` §4.4).
- Know the first bottleneck. For most applications it is the database: indexes, query shape and connection count come before adding instances.
- Read replicas, partitioning, sharding and separate services are architecture decisions that need an ADR and measured evidence.
- Rate-limit expensive endpoints to protect the service from abuse and accidental overload (`backend/03-api-guidelines.md` §7).

## 5. Measuring and testing

- Every performance change MUST include before-and-after measurements in the PR, taken the same way.
- Measure with realistic data volume. A query that is fast on 100 rows may scan millions in production.
- Critical journeys SHOULD have a load test before the first production release and before expected traffic peaks, at the expected peak plus a safety margin agreed by the team.
- Load tests MUST NOT run against production or shared environments without approval, and MUST use synthetic data.
- Profile before changing code: browser performance panel and React profiler for the frontend, APM traces and `EXPLAIN` for the backend.

## 6. Performance regressions

- Track latency percentiles and Web Vitals over time and review them after each release (`project-management/03-deployment-workflow.md` §12).
- A regression that breaks a budget is a defect with the same priority rules as a functional bug (`project-management/02-task-management.md` §11).
- CI SHOULD fail or warn when bundle size grows past the agreed budget, where the tooling supports it.

## 7. Review checklist

- [ ] Performance targets for the affected area are known.
- [ ] Lists, queries and payloads are bounded; no N+1 queries.
- [ ] Slow work runs in background jobs; outbound calls have timeouts.
- [ ] Caching, if added, has a documented key, TTL and invalidation.
- [ ] The service stays stateless and safe with several instances.
- [ ] Before-and-after measurements are in the PR for performance changes.
- [ ] Query plans were checked against realistic data for new or changed queries.
