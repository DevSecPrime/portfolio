# Frontend 05. API Integration

> **Status:** Standard · **Applies to:** Frontend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `backend/03-api-guidelines.md`, `frontend/04-state-management.md`, `backend/04-authentication.md`

## 1. API ownership

NestJS is the authoritative business API. Next.js MUST call the documented API contract rather than accessing the database or reimplementing business workflows.

A Next.js Route Handler MAY act as a backend-for-frontend (BFF) when it provides a deliberate security, cookie, aggregation or protocol boundary. Document that responsibility and avoid duplicating NestJS business logic.

## 2. Centralized API client

- Use one shared API client or a small set of clients by trust boundary.
- Do not scatter base URLs, headers, token handling and error parsing across components.
- Read the API base URL from validated server configuration.
- Set request timeouts.
- Parse response bodies safely.
- Normalize errors into a typed application error.
- Do not log credentials or sensitive request/response bodies.

Example:

```ts
export type ApiError = {
  status: number;
  code?: string;
  message: string;
  details?: unknown;
};

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL is not configured");

  const response = await fetch(new URL(path, baseUrl), {
    ...init,
    headers: {
      Accept: "application/json",
      ...init.headers,
    },
    signal: init.signal ?? AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => undefined);
    throw {
      status: response.status,
      code: body?.code,
      message: body?.message ?? "Request failed",
      details: body?.errors,
    } satisfies ApiError;
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
```

This client is **server-only**: `process.env.API_BASE_URL` is read in Server Components, Server Actions, Route Handlers or a BFF, and is not available in the browser. Client Components MUST NOT call the backend through a raw base URL. Prefer a same-origin Route Handler or server-side fetching; exposing the URL with `NEXT_PUBLIC_` makes it public and MUST NOT be used for anything secret (`01-project-standards.md` §7). Mark the module with `import "server-only"` so it cannot be bundled for the client.

This is a pattern, not a complete production client. Add schema validation for untrusted responses where contract drift would be risky. Handle timeout and network errors separately from HTTP errors.

## 3. Data fetching

- Fetch server-rendered data in Server Components when appropriate.
- Use TanStack Query for interactive client-side server state when required.
- Avoid duplicate requests from parent and child components.
- Cancel obsolete requests where supported.
- Use pagination for large collections.
- Validate query parameters before sending them.
- Do not fetch data in `useEffect` by default when framework or query-library data fetching is more suitable.

## 4. Authentication

- Prefer secure HttpOnly cookies for browser session credentials when feasible.
- Do not store long-lived access or refresh tokens in localStorage.
- Never expose a service-to-service credential to browser code.
- Handle 401 responses consistently; avoid infinite refresh loops.
- A failed refresh MUST clear invalid session state and send the user through the sign-in flow.
- CSRF protections MUST be considered when cookies authenticate state-changing requests.
- Backend authorization remains mandatory.

## 5. Mutations and idempotency

- Use the correct HTTP method and request contract.
- Disable duplicate user submissions while pending.
- Use idempotency keys for operations where retries could create duplicate side effects (for example, payment or order creation).
- Update or invalidate affected query caches after success.
- Do not optimistically update high-impact data unless rollback and reconciliation are implemented.

## 6. Error handling

Handle at least:
- Network failure / timeout.
- 400 validation error.
- 401 unauthenticated.
- 403 forbidden.
- 404 not found.
- 409 conflict.
- 429 rate limited.
- 5xx server failure.

Show users a safe, actionable message. Keep diagnostic details in protected logs/monitoring, not in the UI.

## 7. Contract and type safety

- Generate types from OpenAPI where practical, or maintain explicit shared contract types.
- Do not assume a TypeScript type validates a runtime response.
- Keep request and response schemas aligned with the backend.
- Treat API responses as untrusted input at runtime.
- Version breaking API changes and coordinate frontend/backend rollout.

## 8. Review checklist

- [ ] API client is centralized.
- [ ] Base URL and secrets are server-side.
- [ ] Timeouts and network errors are handled.
- [ ] HTTP errors are normalized.
- [ ] Auth and CSRF behavior are understood.
- [ ] Retry and idempotency behavior is safe.
- [ ] Cache invalidation is correct.
- [ ] Contracts are documented and tested.
