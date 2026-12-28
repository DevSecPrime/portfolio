# Frontend 01. Next.js Architecture

> **Status:** Standard · **Applies to:** Frontend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `frontend/02-folder-structure.md`, `frontend/03-component-guidelines.md`, `engineering/10-performance-and-scalability.md`

## 1. Baseline

Use Next.js App Router with TypeScript. Follow the official documentation for the exact Next.js version in use because caching, rendering and configuration behavior can change between releases.

## 2. Rendering rules

- Server Components MUST be the default.
- Add `"use client"` only to the smallest component subtree that needs state, effects, event handlers, browser APIs or client-only libraries.
- Do not mark an entire route as client-side just because one interactive widget needs client state.
- Use Server Components for secure server-side data access and initial rendering where appropriate.
- Client Components MUST NOT receive secrets or privileged server-only objects through props.
- Use server-only modules for code that must never enter a browser bundle.

## 3. Routing and layouts

- Route segments MUST represent navigable application routes.
- Use route groups `(group)` to organize routes without changing the URL.
- Use dynamic segments `[id]` only when the URL identifies a resource.
- Keep shared navigation and page shells in layouts.
- Use `loading.tsx`, `error.tsx`, `not-found.tsx` and `global-error.tsx` where appropriate.
- Error boundaries MUST provide a safe recovery path and MUST NOT expose internal details.
- Route handlers are for frontend-owned HTTP endpoints such as webhooks or a deliberate backend-for-frontend boundary; they are not a reason to duplicate the NestJS API.

## 4. Data fetching

- Prefer fetching data in Server Components when it improves initial rendering and does not require client interaction.
- Use a shared typed API client; do not scatter raw `fetch` calls across components.
- Use TanStack Query when client-side caching, background refetching, mutations or synchronized server state are needed.
- Do not fetch the same data independently in multiple components when it can be fetched once and passed down.
- Define request timeouts and handle non-2xx responses explicitly.
- Never assume `fetch` throws for HTTP error status codes; inspect `response.ok` or use a client that normalizes errors.

## 5. Caching and revalidation

Caching behavior MUST be explicit. For each data request, decide:
- Is the data public or user-specific?
- Can it be cached?
- What is the freshness requirement?
- What event invalidates it?
- Could one user's data be served to another user?

Rules:
- Do not cache user-specific responses in a shared cache unless the cache key and isolation are proven safe.
- Use the caching and revalidation APIs supported by the installed Next.js version.
- Do not rely on undocumented defaults.
- Document cache tags, TTLs and invalidation paths for important data.
- Test behavior after mutations and between users.

## 6. Authentication and protected routes

- The backend is the authorization authority.
- Next.js Middleware and server-side route checks may improve navigation, but do not replace NestJS guards and resource-level authorization.
- Protect server-side data requests as well as page navigation.
- Do not store long-lived credentials in localStorage.
- Prefer secure HttpOnly cookies for browser session credentials when the architecture supports them.
- Handle expired sessions and refresh failures consistently.

## 7. Forms

- Use a consistent form library when forms become complex.
- Validate for user feedback on the client and repeat all security-relevant validation on the backend.
- Display field-level errors and a form-level error.
- Prevent duplicate submissions while a request is pending.
- Preserve user input when safe after recoverable failures.
- Never trust hidden inputs for prices, roles, tenant IDs or permissions.

## 8. Performance

- Use `next/image` or an approved image strategy for optimized images.
- Use `next/font` or a documented font-loading strategy.
- Keep client bundles small; dynamically import large client-only libraries when appropriate.
- Avoid unnecessary state updates and expensive rendering.
- Use pagination or incremental loading for large datasets.
- Measure Core Web Vitals and bundle size before and after performance work.
- Avoid premature memoization; use memoization when profiling or known expensive work justifies it.

Performance budgets and the measurement process: `engineering/10-performance-and-scalability.md`.

## 9. Accessibility and public discovery

User-facing UI SHOULD meet **WCAG 2.2 Level AA** unless a documented exception is approved for a specific surface. Exceptions MUST NOT weaken security or authorization.

- Use semantic HTML and keyboard-operable controls.
- Provide labels, accessible names, focus indicators and meaningful error messages.
- Maintain logical heading order.
- Provide alt text for meaningful images; use empty alt text for decorative images.

The full accessibility standard, including WCAG 2.2 criteria and testing, is `frontend/07-accessibility.md`.

For **public, unauthenticated** pages (marketing, landing, static content), follow `frontend/06-public-pages-seo-geo-aeo.md` for SEO, GEO and AEO. In-app authenticated routes are not SEO targets unless explicitly documented.

## 10. Environment variables

- Server-only variables MUST NOT use `NEXT_PUBLIC_`.
- Any `NEXT_PUBLIC_` value MUST be treated as public.
- Validate required variables at startup/build as appropriate.
- Keep `.env.example` updated without real secrets.

## 11. Next.js review checklist

- [ ] Server Components used by default.
- [ ] Client boundaries are small and justified.
- [ ] No secrets or privileged logic in client bundles.
- [ ] Data fetching is centralized and typed.
- [ ] Cache behavior and user isolation are understood.
- [ ] Loading, error and not-found states exist.
- [ ] Forms validate on both client and server.
- [ ] WCAG 2.2 AA requirements are met or an exception is documented.
- [ ] Public routes meet `06-public-pages-seo-geo-aeo.md` when indexable.
- [ ] Performance decisions are based on measurement.
