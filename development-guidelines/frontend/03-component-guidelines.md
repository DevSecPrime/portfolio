# Frontend 03. Component Guidelines

> **Status:** Standard · **Applies to:** Frontend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `frontend/07-accessibility.md`, `frontend/04-state-management.md`, `frontend/02-folder-structure.md`

## 1. Component responsibilities

A component MUST have one clear UI responsibility. Keep page composition, reusable UI primitives and domain workflows separate.

- Route components compose a page.
- Feature components implement feature-specific UI.
- Shared components implement reusable application UI.
- UI primitives remain domain-agnostic.
- Business decisions belong in the backend; frontend code may implement presentation logic.

## 2. Component design rules

- Use function components and TypeScript.
- Define props explicitly; avoid `any`.
- Prefer composition and children over components with many boolean flags.
- Keep state local unless multiple parts of the application genuinely need it.
- Avoid components with unrelated responsibilities.
- Extract repeated UI when reuse improves consistency or maintainability.
- Do not abstract a one-off component without a clear benefit.
- Avoid passing large unrelated objects when a component needs only a few fields.
- Use stable keys for rendered lists.
- Do not use array indexes as keys when items can be reordered, inserted or removed.

Example:

```tsx
type UserSummaryProps = {
  name: string;
  email: string;
  status: "active" | "disabled";
};

export function UserSummary({
  name,
  email,
  status,
}: UserSummaryProps) {
  return (
    <section aria-label="User summary">
      <h2>{name}</h2>
      <p>{email}</p>
      <span>{status}</span>
    </section>
  );
}
```

## 3. Server and Client Components

- Keep components server-rendered by default.
- Put `"use client"` at the smallest boundary that needs interactivity.
- Do not pass functions, class instances or other non-serializable values across Server-to-Client Component boundaries unless supported by the framework.
- Do not access browser APIs during server rendering.
- Keep server-only data access out of client modules.

## 4. Forms and input controls

- Every input MUST have a programmatic label.
- Validation errors MUST be associated with the relevant field.
- Use correct input types and autocomplete attributes.
- Disable or guard duplicate submissions while pending.
- Show pending, success and failure states.
- Preserve accessible focus behavior after validation failures.
- Client validation improves usability; backend validation remains authoritative.
- Do not use placeholder text as the only label.

## 5. Accessibility

Components for user-facing flows SHOULD support **WCAG 2.2 Level AA** (perceivable, operable, understandable, robust). Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) as the reference for audits and remediation.

- Use semantic elements (`button`, `nav`, `main`, `form`, headings).
- All functionality MUST be usable by keyboard.
- Provide visible focus states.
- Use accessible names for icon-only buttons.
- Ensure dialogs manage focus and restore it when closed.
- Do not communicate status by color alone.
- Respect reduced-motion preferences.
- Use ARIA only when native HTML semantics are insufficient.

Contrast, target size, focus, live regions and testing requirements: `frontend/07-accessibility.md`.

## 6. Styling

- Follow one project-wide styling approach and design token system.
- Avoid inline styles for values that belong in design tokens or shared classes.
- Do not create arbitrary one-off colors, spacing or typography without design approval.
- Keep responsive behavior intentional and test relevant viewport sizes.
- Avoid global CSS selectors that unexpectedly affect feature components.

## 7. Loading, empty and error states

Every data-driven component MUST define:
- Loading state.
- Empty state.
- Error state.
- Success state.
- Disabled or pending state for actions where relevant.

Do not render a blank area when a request fails. Give users a useful next step without exposing internal errors.

## 8. Performance

- Avoid unnecessary effects; derive values during render when possible.
- Clean up subscriptions, listeners and timers.
- Avoid expensive work during render; memoize only when justified.
- Lazy-load heavy client-only components when appropriate.
- Use optimized image handling.
- Avoid rendering large lists without pagination or virtualization where needed.

## 9. Component testing

Test user-visible behavior rather than implementation details:
- Accessible labels and roles.
- User interactions.
- Validation and error states.
- Loading and empty states.
- Permission-dependent visibility (while remembering backend authorization is still required).

## 10. Component review checklist

- [ ] One clear responsibility.
- [ ] Typed props and no unjustified `any`.
- [ ] Smallest possible client boundary.
- [ ] WCAG 2.2 AA–oriented labels, keyboard behavior and focus.
- [ ] Loading, empty, error and success states.
- [ ] No duplicated business rules.
- [ ] No avoidable effects or expensive rendering.
- [ ] Tests cover important behavior.
