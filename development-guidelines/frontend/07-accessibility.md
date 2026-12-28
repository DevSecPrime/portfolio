# Frontend 07. Accessibility

> **Status:** Standard · **Applies to:** Frontend, design, QA · **Owner:** Technical lead with design lead · **Last reviewed:** 2026-12-16
>
> **Related:** `frontend/03-component-guidelines.md`, `frontend/01-nextjs-architecture.md`, `engineering/03-testing-guidelines.md`, `frontend/06-public-pages-seo-geo-aeo.md`

## 1. Purpose and target

This is the canonical accessibility standard. The short component rules in `frontend/03-component-guidelines.md` §4–§5 and the target in `frontend/01-nextjs-architecture.md` §9 summarize it; this document adds the criteria, patterns and testing process behind them.

**Target:** user-facing UI SHOULD conform to **WCAG 2.2 Level AA** ([W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)). A surface that does not meet it needs a documented exception (`01-project-standards.md` §11) with a remediation date. Projects with a legal or contractual accessibility requirement MUST treat AA as mandatory and record the requirement at kickoff.

Accessibility is designed in, not added at the end. Designs handed to development SHOULD already specify focus order, states, contrast and text alternatives.

## 2. Core requirements

### 2.1 Structure and semantics

- Use native elements for their purpose: `button` for actions, `a` for navigation, `label` for inputs, `table` for tabular data, `ul`/`ol` for lists.
- Each page MUST have a unique, descriptive `<title>`, one `<h1>`, and headings in a logical order without skipped levels. This is an internal standard stricter than Level AA: AA requires structure that conveys relationships (WCAG 1.3.1), while section headings that organize content in order (2.4.10) are Level AAA. Keep the MUST anyway; skipped levels confuse screen reader navigation and are easy to prevent.
- Use landmarks (`header`, `nav`, `main`, `footer`) and provide a "skip to main content" link on pages with repeated navigation.
- Set the page language (`<html lang="…">`).
- Use ARIA only when native HTML cannot express the role or state. Incorrect ARIA is worse than none.

### 2.2 Keyboard and focus

- All functionality MUST work with a keyboard alone, in a logical order, with no keyboard traps.
- Focus MUST be visible, and MUST NOT be hidden behind sticky headers, footers or overlays (WCAG 2.2: focus not obscured).
- Dialogs MUST move focus into the dialog, keep it there while open, close on `Escape`, and return focus to the trigger.
- After client-side navigation, move focus to the new page's main heading or announce the change. Single-page navigation is otherwise silent for screen reader users.
- Do not remove focus outlines without an equally visible replacement.

### 2.3 Visual design

| Requirement | Minimum (AA) |
|---|---|
| Text contrast | 4.5:1; 3:1 for large text, which WCAG defines as at least 18 pt (about 24 px) regular or 14 pt (about 18.67 px) bold. Teams MAY set stricter targets |
| Non-text contrast (icons, input borders, focus indicators, chart lines) | 3:1 against adjacent colors |
| Pointer target size | At least 24 × 24 CSS px, or enough spacing around smaller targets (WCAG 2.2) |
| Text resize and reflow | Usable at 200% zoom and at 320 CSS px width without horizontal scrolling |

- Do not communicate information by color alone; add text, icons or patterns.
- Respect `prefers-reduced-motion`; avoid content that flashes more than three times per second.
- Do not put text in images unless it is a logo.

### 2.4 Forms

The form rules in `frontend/03-component-guidelines.md` §4 apply. In addition:
- Group related controls with `fieldset` and `legend` (radio groups, address blocks).
- Mark required fields in text, not only with color or an asterisk without explanation.
- On submit failure, show an error summary or move focus to the first invalid field, and connect each message to its field with `aria-describedby`.
- Do not ask users to re-enter information already given in the same process (WCAG 2.2: redundant entry).
- Authentication MUST NOT rely on a cognitive test such as remembering or transcribing a code without allowing paste or a password manager (WCAG 2.2: accessible authentication).

### 2.5 Images, media and dynamic content

- Meaningful images need alt text that conveys their purpose; decorative images use `alt=""`.
- Icon-only buttons need an accessible name (`aria-label` or visually hidden text).
- Charts need a text alternative: a summary, a data table or both.
- Video needs captions; audio-only content needs a transcript.
- Status messages that appear without a focus change (toasts, "saved", search result counts) MUST be announced through a live region (`role="status"` or `aria-live="polite"`).
- Drag-and-drop and other dragging interactions MUST have a single-pointer or keyboard alternative (WCAG 2.2: dragging movements).

### 2.6 Common components

Use the established patterns from the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) for menus, tabs, comboboxes, accordions, dialogs and data grids. Prefer a well-tested accessible component library over building these from scratch; custom versions MUST be tested with a keyboard and a screen reader.

## 3. Testing

Automated tools find only part of the issues. Testing combines three layers:

| Layer | When | How |
|---|---|---|
| Static and automated checks | Every PR | `eslint-plugin-jsx-a11y`; axe-based checks in component or E2E tests (for example `@axe-core/playwright`) on key pages and states |
| Manual keyboard check | Every PR that changes interaction | Tab through the changed flow: order, visibility of focus, no traps, dialogs and menus work |
| Screen reader check | Before release of new or changed critical flows | At least one screen reader and browser pairing used by your users (for example NVDA with Firefox or Chrome, VoiceOver with Safari) |

- New axe violations of serious or critical impact MUST fail the check for the pages it covers. "Serious" and "critical" are axe (Deque) impact ratings, not WCAG conformance levels; a minor-rated violation can still fail a WCAG success criterion.
- Accessibility defects are product defects (`engineering/03-testing-guidelines.md` §6.1) and are prioritized by user impact like any other bug.
- Record known accessibility issues and planned fixes; projects with external requirements SHOULD keep an accessibility statement.

## 4. Review checklist

- [ ] Native elements are used; headings and landmarks are logical; page has a title and language.
- [ ] Everything works by keyboard; focus is visible, not obscured and managed in dialogs and route changes.
- [ ] Contrast and target sizes meet §2.3; information is not conveyed by color alone.
- [ ] Inputs have labels; errors are announced and linked to fields; no redundant entry.
- [ ] Images, icons and charts have text alternatives; media has captions.
- [ ] Dynamic status messages use live regions.
- [ ] Automated a11y checks pass; manual keyboard check done; screen reader check done for critical flows.
