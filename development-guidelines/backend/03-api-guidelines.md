# Backend 03. API Guidelines

> **Status:** Standard · **Applies to:** Backend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `backend/01-nestjs-architecture.md`, `frontend/05-api-integration.md`, `database/04-transactions-and-concurrency.md`

## 1. API conventions

Use REST and JSON by default. Use a consistent prefix and version, for example `/api/v1`.

| Operation | Method | Example |
|---|---|---|
| List | GET | `/api/v1/users` |
| Read | GET | `/api/v1/users/{id}` |
| Create | POST | `/api/v1/users` |
| Replace | PUT | `/api/v1/users/{id}` |
| Partial update | PATCH | `/api/v1/users/{id}` |
| Delete | DELETE | `/api/v1/users/{id}` |

Use nouns for resource paths. Use action endpoints only when the operation is not naturally represented as CRUD, and document the reason.

## 2. Status codes

- `200 OK`: successful read or update with a response.
- `201 Created`: resource created; include `Location` when useful.
- `202 Accepted`: asynchronous work accepted but not completed.
- `204 No Content`: successful operation with no response body.
- `400 Bad Request`: malformed or invalid request.
- `401 Unauthorized`: authentication is missing or invalid.
- `403 Forbidden`: caller is authenticated but not permitted.
- `404 Not Found`: resource does not exist or is intentionally concealed.
- `409 Conflict`: state or uniqueness conflict.
- `422 Unprocessable Content`: optionally use for semantically invalid input if adopted consistently.

NestJS `ValidationPipe` returns `400` for DTO validation failures by default. Use `422` only if the project configures it (for example with the pipe's `errorHttpStatusCode` option) and applies it consistently across the API and its OpenAPI documentation.
- `429 Too Many Requests`: rate limit exceeded.
- `500 Internal Server Error`: unexpected server failure.

Do not use `200` for every outcome.

## 3. DTOs and validation

- Every request body MUST use a DTO or validated schema.
- Query and path parameters MUST be validated and transformed.
- Reject unknown fields for security-sensitive DTOs where practical.
- Use explicit response DTOs to avoid exposing internal fields.
- Never trust client-supplied role, owner, tenant, price or permission fields without server-side verification.

## 4. Response contract

Choose one response convention for the whole API and document it. Example:

```json
{
  "data": {
    "id": "usr_123",
    "name": "Asha"
  }
}
```

Paginated response:

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 125,
    "totalPages": 7
  }
}
```

Error response:

```json
{
  "statusCode": 400,
  "code": "VALIDATION_ERROR",
  "message": "Request validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Must be a valid email address"
    }
  ],
  "requestId": "req_..."
}
```

Do not mix incompatible response envelopes across modules. If the project chooses a global `success` property, use it consistently.

**Error format standard:** This handbook uses Nest-style JSON error bodies (`statusCode`, `code`, `message`, optional `errors` and `requestId`). It does not require [RFC 7807](https://www.rfc-editor.org/rfc/rfc7807) `application/problem+json`. Projects that adopt Problem Details MUST document that choice in an ADR and apply it consistently across all modules.

## 5. Pagination, filtering and sorting

- List endpoints MUST have bounded result sizes.
- Define a default and maximum page size.
- Validate page, limit, filters and sort fields.
- Allowlist sortable fields; never interpolate arbitrary client input into SQL.
- Use cursor pagination for large or frequently changing datasets where offset pagination becomes inefficient or unstable.
- Return pagination metadata consistently.

## 6. Idempotency and concurrency

- Use idempotency keys for operations where duplicate requests can cause financial or other significant side effects.
- Define key scope, expiry and stored result behavior.
- Use optimistic concurrency or version checks where lost updates are a risk.
- Do not blindly retry non-idempotent operations.

How to implement version checks, conditional updates and idempotency keys in the database: `database/04-transactions-and-concurrency.md` §5 and §7.

## 7. API security

- Authenticate and authorize every protected route.
- Enforce resource ownership and tenant scope.
- Apply rate limits to login, password reset, OTP and expensive endpoints.
- Limit request body size.
- Configure CORS with explicit origins.
- Avoid leaking whether sensitive accounts exist where that enables enumeration.
- Do not include secrets or unnecessary personal data in responses.

## 8. OpenAPI / Swagger

- Document all externally consumed endpoints.
- Document authentication requirements, parameters, request bodies, response codes and error shapes.
- Keep examples realistic but free of personal or secret data.
- Generate or validate frontend types from the API contract where practical.
- Treat breaking contract changes as versioning/release work.

## 9. API review checklist

- [ ] Resource path and method are consistent.
- [ ] API version is correct.
- [ ] DTOs and query parameters are validated.
- [ ] Status codes are meaningful.
- [ ] Response and error shapes are consistent.
- [ ] Pagination and sorting are bounded and safe.
- [ ] Authorization and tenant scope are enforced.
- [ ] Idempotency/concurrency needs are addressed.
- [ ] OpenAPI documentation is updated.
