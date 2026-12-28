# Backend 01. NestJS Architecture

> **Status:** Standard · **Applies to:** Backend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `backend/02-module-structure.md`, `backend/03-api-guidelines.md`, `engineering/09-observability.md`

## 1. Baseline

Use NestJS with TypeScript and its module, dependency injection, guard, pipe, interceptor and exception-filter mechanisms. Keep framework concerns at the application boundary.

## 2. Application layers

| Layer | Responsibility |
|---|---|
| Controller | HTTP transport: route, status, request mapping |
| DTO / schema | Validate and describe external input |
| Application service | Coordinate a use case |
| Domain model / service | Enforce business rules when domain complexity requires it |
| Repository / data adapter | Persist and retrieve data |
| Integration adapter | Communicate with external providers |

Not every simple feature needs every layer. Add layers when they protect a meaningful boundary or improve testability.

## 3. Bootstrap standards

`main.ts` MUST configure, as applicable:
- Global request validation and transformation.
- API prefix and versioning.
- CORS with explicit allowed origins.
- Security headers.
- Request size limits.
- Swagger/OpenAPI in approved environments.
- Global exception handling and response behavior.
- Shutdown hooks and health endpoints.

Validate configuration at startup and fail fast when required settings are missing.

## 4. Controllers

Controllers MUST:
- Remain thin.
- Use explicit DTOs for request data.
- Delegate use cases to providers/services.
- Apply authentication and authorization controls.
- Set appropriate HTTP status codes.
- Avoid direct database access and business orchestration.

Controllers MUST NOT contain complex business rules or return raw ORM models by default.

## 5. Services and domain logic

- Services MUST have a clear responsibility.
- Business rules MUST be testable without requiring an HTTP request.
- Use dependency injection rather than manually constructing dependencies.
- Keep transaction boundaries explicit.
- Avoid a single oversized service that owns unrelated workflows.
- Avoid circular dependencies; redesign boundaries before using `forwardRef`.

## 6. Validation and transformation

- Validate every external input, including query parameters, route parameters, headers where relevant and request bodies.
- Use a consistent validation approach.
- Reject unexpected fields for sensitive or strict contracts where practical.
- Normalize input deliberately; do not silently change business meaning.
- Validate configuration separately from request DTOs.

## 7. Cross-cutting concerns

Use NestJS mechanisms intentionally:
- Guards: authentication and authorization.
- Pipes: validation and transformation.
- Interceptors: timing, response mapping or cross-cutting request behavior.
- Exception filters: consistent error mapping.
- Middleware: low-level request processing such as correlation IDs.

Do not hide core business behavior in a guard or interceptor.

## 8. Database access

- Controllers MUST NOT use ORM clients directly.
- Keep persistence code in a repository/data-access provider or a clearly defined service boundary.
- Use transactions for atomic multi-write operations.
- Select fields deliberately; avoid returning sensitive columns.
- Avoid N+1 queries and unbounded result sets.
- Do not leak ORM-specific exceptions to clients.

## 9. Error handling

- Use meaningful application error codes.
- Map known domain errors to suitable HTTP responses.
- Return safe messages to clients.
- Log unexpected errors with correlation IDs.
- Do not expose stack traces, SQL, file paths or secrets in production responses.

## 10. Configuration and lifecycle

- Use typed/validated configuration.
- Do not read environment variables ad hoc throughout business code.
- Implement graceful shutdown for database connections and workers.
- Expose liveness and readiness separately when operationally useful.
- Keep scheduled jobs and queue consumers in clearly owned modules.

## 11. Backend review checklist

- [ ] Modules represent business capabilities.
- [ ] Controllers are thin.
- [ ] Services have clear responsibilities.
- [ ] DTO validation is applied.
- [ ] Guards enforce authorization.
- [ ] Persistence is isolated.
- [ ] Transactions cover atomic workflows.
- [ ] Errors are normalized and safe.
- [ ] Configuration is validated.
- [ ] Health, logging and shutdown behavior are defined.
