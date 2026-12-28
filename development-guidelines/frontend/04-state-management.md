# Frontend 04. State Management

> **Status:** Standard · **Applies to:** Frontend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `frontend/05-api-integration.md`, `frontend/03-component-guidelines.md`

## 1. Classify state before choosing a library

| State type | Examples | Default approach |
|---|---|---|
| Server state | Users, orders, products from API | Server Components or TanStack Query |
| URL state | Search, filters, page, sort | Search params / route |
| Local UI state | Open dialog, active tab | `useState` / `useReducer` |
| Shared client state | Theme, temporary wizard state | Context or Zustand |
| Complex client workflows | Large coordinated client state | Redux Toolkit when justified |
| Form state | Field values, validation | React Hook Form or native controlled inputs |

Do not put all application state into one global store.

## 2. Server state

- Treat backend data as server-owned state.
- Prefer Server Component fetching for initial page data when appropriate.
- Use TanStack Query for client-side cache, mutations, refetching and synchronization needs.
- Do not copy query results into Zustand/Redux without a specific reason.
- Define stale time, retry and invalidation behavior intentionally.
- Invalidate or update relevant queries after mutations.
- Avoid retrying non-idempotent mutations automatically.

## 3. URL state

Put shareable and navigable state in the URL:
- Search terms.
- Filters.
- Sort order.
- Pagination.
- Selected resource identifiers when appropriate.

Rules:
- URLs MUST be safe to share and bookmark.
- Validate and normalize query parameters.
- Do not put secrets or sensitive personal data in URLs.
- Use browser history behavior intentionally.

## 4. Local and shared state

- Keep state as close as possible to where it is used.
- Lift state only to the nearest common owner.
- Use Context for low-frequency shared values such as theme or locale.
- Use Zustand for small-to-medium shared client state when Context becomes awkward.
- Use Redux Toolkit when complex transitions, middleware, debugging or broad coordinated state justify it.
- Do not create a global store for a single component.

## 5. Forms

- Use one consistent form strategy across the project.
- Use schema validation where forms have meaningful constraints.
- Client validation MUST mirror important user-facing rules but MUST NOT replace backend validation.
- Normalize values before submission where appropriate.
- Map backend validation errors to fields.
- Prevent duplicate submission.
- Do not keep passwords or sensitive values longer than necessary.

## 6. State design rules

- Store the minimum state needed; derive computed values.
- Avoid storing duplicate representations of the same data.
- Avoid deeply nested mutable state where simpler normalized state works.
- Define clear actions and transitions for complex workflows.
- Reset user-specific state on logout or account/tenant switch.
- Ensure cache keys include all dimensions that affect returned data, including tenant or user scope where required.

## 7. Example decision guide

1. Can it be derived from props or other state? Do not store it.
2. Is it data from the backend? Use server fetching or a server-state library.
3. Should it be shareable/bookmarkable? Put it in the URL.
4. Is it used only by one component? Use local state.
5. Is it shared across distant components? Consider Context or Zustand.
6. Is the workflow complex enough to need explicit transitions and middleware? Consider Redux Toolkit.

## 8. Review checklist

- [ ] State type is identified.
- [ ] No duplicated server state.
- [ ] URL contains shareable filters and pagination.
- [ ] Cache keys and invalidation are correct.
- [ ] User/tenant state is cleared or scoped correctly.
- [ ] Mutations handle pending, success and error states.
- [ ] No unnecessary global store.
