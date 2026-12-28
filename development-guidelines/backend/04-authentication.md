# Backend 04. Authentication & Authorization

> **Status:** Standard · **Applies to:** Backend, frontend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `engineering/02-security-guidelines.md`, `backend/03-api-guidelines.md`, `frontend/01-nextjs-architecture.md`

## 1. Concepts

- **Authentication:** verifies who the caller is.
- **Authorization:** decides what the authenticated caller may do.
- **Session:** server-recognized authenticated state.
- **Access token:** short-lived credential used to access APIs.
- **Refresh token:** credential used to renew an access session.

Authentication does not imply authorization. Every protected operation MUST perform authorization checks.

## 2. Select an authentication model

Choose and document one model:
- Server-managed session with secure cookies.
- Short-lived access token plus rotating refresh token.
- Trusted identity provider using OpenID Connect.

Do not combine multiple models without a clear need. Prefer a mature identity provider when it reduces security and maintenance risk.

## 3. Password handling

If the application manages passwords:
- Hash passwords using a modern password-hashing algorithm such as Argon2id or bcrypt with an appropriate cost.
- Never encrypt passwords for later recovery.
- Never store or log plain-text passwords.
- Apply password reset tokens with short expiry, single use and secure random generation.
- Rate-limit login, reset and verification endpoints.
- Use generic responses where needed to reduce account enumeration.
- Require re-authentication or step-up verification for sensitive account changes.

## 4. Token/session handling

For token-based authentication:
- Access tokens MUST be short-lived.
- Validate signature, issuer, audience, expiry and allowed algorithm.
- Refresh tokens MUST rotate on use and support revocation.
- Detect refresh-token reuse where the chosen design supports it.
- Store refresh-token hashes or session identifiers server-side when revocation is required.
- Define logout and account-compromise behavior.
- Never put tokens in URLs or logs.

For browser applications:
- Prefer HttpOnly, Secure cookies with an intentional SameSite setting.
- Consider CSRF protections for cookie-authenticated state-changing requests.
- Do not store long-lived credentials in localStorage.
- Configure cookie domain, path and expiry narrowly.

## 5. Authorization

Use the simplest authorization model that satisfies the product:
- Role-Based Access Control (RBAC) for role permissions.
- Attribute/resource-based checks when access depends on ownership, tenant, status or relationships.

Rules:
- Enforce authorization in NestJS, not only in Next.js.
- Check permissions at the resource/action level.
- Verify ownership and tenant scope in data access queries or application services.
- Deny by default.
- Keep permission definitions centralized and testable.
- Do not trust role or permission values supplied by the client.

## 6. NestJS implementation

- Use Passport strategies or another approved authentication integration.
- Use guards to authenticate and enforce route-level permissions.
- Use decorators only as metadata helpers; the guard MUST enforce the rule.
- Use a request-scoped user context only when needed; avoid request scope by default.
- Ensure background jobs have explicit service identity and authorization assumptions.

## 7. Account lifecycle

Define behavior for:
- Registration and verification.
- Login and logout.
- Password reset.
- Email/phone change.
- Session listing and revocation.
- Account disablement and deletion.
- Role/permission changes.
- Suspicious activity and account recovery.

Revoking a user or session MUST take effect within the documented security window.

## 8. Required tests

- Missing, malformed, expired and revoked credentials.
- Invalid signature/issuer/audience.
- User disabled or deleted.
- Role allowed and denied.
- Resource owner allowed and non-owner denied.
- Cross-tenant access denied.
- Refresh rotation and reuse behavior.
- Logout and session revocation.
- CSRF behavior when cookie authentication is used.

## 9. Review checklist

- [ ] Authentication model documented.
- [ ] Password hashing is secure.
- [ ] Token/session expiry and revocation are defined.
- [ ] Cookies and CSRF controls are configured.
- [ ] Authorization is enforced server-side.
- [ ] Resource ownership and tenant isolation are tested.
- [ ] Rate limiting and account recovery are implemented.
- [ ] Secrets and credentials are never logged.
