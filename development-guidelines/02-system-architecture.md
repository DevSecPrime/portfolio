# 02. System Architecture

> **Status:** Standard · **Applies to:** All projects · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `01-project-standards.md`, `backend/06-integrations-and-background-jobs.md`, `engineering/09-observability.md`, `engineering/10-performance-and-scalability.md`

## 1. Target architecture

The default architecture separates the web experience, application/API layer, domain behavior and persistence.

```text
Browser / Mobile Web
        |
        | HTTPS
        v
Next.js Application
  - Routes and layouts
  - Server Components
  - Client interactions
  - UI and presentation
        |
        | HTTPS / REST / JSON
        v
NestJS API
  - Authentication / authorization
  - Controllers and DTOs
  - Application services
  - Domain rules
  - Integration adapters
        |
        v
Persistence / Infrastructure
  - PostgreSQL
  - Redis (optional)
  - Object storage (optional)
  - External providers
```

## 2. Responsibility boundaries

### Next.js MUST
- Render pages and layouts, manage navigation and present application state.
- Perform UI-level validation for usability.
- Call approved backend APIs for business operations.
- Handle loading, empty, error and success states.
- Keep secrets and privileged operations on the server.

### Next.js MUST NOT
- Connect directly to the production database.
- Become a second implementation of core business rules.
- Treat hidden buttons or client-side route checks as authorization.
- Expose private environment variables or service credentials.

### NestJS MUST
- Own business rules and authoritative validation.
- Authenticate callers and authorize every protected operation.
- Enforce resource ownership and tenant boundaries.
- Coordinate transactions and persistence.
- Integrate with external services through isolated adapters.
- Return stable API contracts rather than raw persistence models.

### Database MUST
- Enforce data integrity with constraints where possible.
- Be accessed through backend-owned data access code.
- Have schema changes represented by reviewed migrations.
- Have backup, restore and access-control procedures.

## 3. Request flow

A typical authenticated request follows this sequence:

1. Browser requests a Next.js route.
2. Next.js renders the page and, where appropriate, requests data from NestJS.
3. NestJS middleware/interceptors establish request context and correlation ID.
4. Guards authenticate the caller and authorize access.
5. Pipes validate and transform incoming DTOs.
6. Controller maps the HTTP request to an application service.
7. Service applies business rules and coordinates repositories/integrations.
8. Repository performs database operations, using a transaction when required.
9. Controller returns a documented response DTO.
10. Next.js renders or updates the UI and handles the result.

The exact order of NestJS lifecycle components depends on framework execution semantics; teams MUST follow the framework lifecycle rather than inventing custom ordering.

## 4. Dependency direction

Use inward dependency direction:
- Presentation depends on application interfaces.
- Application services coordinate domain behavior.
- Domain rules SHOULD avoid depending on web frameworks, ORM details or vendor SDKs.
- Infrastructure implements interfaces required by application/domain code.

Do not introduce Clean Architecture layers mechanically. Use boundaries where they protect business rules, testability or replaceable infrastructure.

## 5. Module and service boundaries

- A module MUST own a coherent business capability (for example, users, billing or inventory).
- A module MUST expose a small public interface through its exported providers.
- Other modules MUST NOT import another module's internal files directly.
- Shared modules MUST contain genuinely cross-domain capabilities, not a miscellaneous dumping ground.
- Cross-module workflows MUST be coordinated through an application service, a well-defined interface or an event—not by reaching into private internals.

## 6. API and integration boundaries

- Use versioned REST endpoints by default.
- Publish an OpenAPI specification for public or team-consumed APIs.
- Define timeouts for outbound HTTP calls.
- Use retries only for transient failures and only when the operation is safe to retry.
- Use idempotency keys for retryable operations that create payments, orders or other high-impact records.
- Validate and normalize external provider responses.
- Keep provider-specific SDKs behind adapters.
- Never assume an external provider is always available.

Implementation rules for adapters, retries and webhooks: `backend/06-integrations-and-background-jobs.md` §2–§3.

## 7. Multi-tenancy

If the product is multi-tenant:
- Tenant identity MUST be derived from a trusted authenticated context, not blindly accepted from request body fields.
- Every tenant-owned read and write MUST be scoped to the authorized tenant.
- Database constraints and query patterns SHOULD reduce the chance of cross-tenant access.
- Tests MUST verify that one tenant cannot read or modify another tenant's data.
- Background jobs and event consumers MUST carry and validate tenant context.

## 8. Caching

Caching is optional and MUST be based on a defined use case.

Before adding a cache, document:
- What is cached and why.
- Cache key structure and tenant scope.
- TTL and invalidation strategy.
- Behavior when the cache is unavailable.
- Whether stale data is acceptable.

Never cache sensitive data in a shared cache without appropriate isolation and controls. The database remains the source of truth unless explicitly designed otherwise.

## 9. Background jobs and events

Use background processing for work that is slow, retryable or not required to complete the HTTP response.

Examples: email delivery, report generation, media processing and provider synchronization.

Rules:
- Jobs MUST be idempotent or protected against duplicate execution.
- Jobs MUST have retry limits and failure handling.
- Poison messages MUST be observable and recoverable.
- Events SHOULD describe facts that have happened; commands request work.
- Do not introduce a message broker until asynchronous scale or reliability needs justify it.

Implementation rules for jobs, queues and scheduled tasks: `backend/06-integrations-and-background-jobs.md` §4.

## 10. Observability

Every service MUST provide:
- Structured logs with timestamp, severity, service and environment.
- Request/correlation IDs across service boundaries.
- Error monitoring with useful stack context but no secrets.
- Health and readiness checks.
- Metrics for latency, error rate and resource use where supported.
- Alerts for user-impacting failures.

Logs MUST NOT include passwords, access tokens, refresh tokens, full payment data or unnecessary personal information.

Log format, levels, correlation, metrics and alerting rules: `engineering/09-observability.md`. Performance targets and scalability rules: `engineering/10-performance-and-scalability.md`.

## 11. Architecture Decision Records

Create an ADR for material choices such as database, ORM, authentication model, tenancy, queue, cache, API style or deployment topology.

Template:

```md
# ADR-NNN: Decision title
- Status: Proposed | Accepted | Superseded
- Date:
- Owner:

## Context
What problem or constraint exists?

## Decision
What are we choosing?

## Alternatives
What realistic options were considered?

## Consequences
Benefits, costs, risks and migration impact.
```

## 12. Architecture review checklist

- [ ] Responsibilities are clear and not duplicated.
- [ ] Dependencies point in the intended direction.
- [ ] Business rules have one authoritative owner.
- [ ] Authentication, authorization and tenant scope are enforced server-side.
- [ ] External services have timeouts and failure handling.
- [ ] Data consistency and transaction boundaries are defined.
- [ ] Caching and asynchronous work have explicit lifecycle rules.
- [ ] Observability and operational ownership are defined.
- [ ] Material decisions are documented.
