# Engineering 02. Security Guidelines

> **Status:** Standard · **Applies to:** All projects · **Owner:** Technical lead with security owner · **Last reviewed:** 2026-12-16
>
> **Related:** `backend/04-authentication.md`, `backend/07-file-and-media-handling.md`, `engineering/09-observability.md`

## 1. Security baseline

Security MUST be considered during requirements, architecture, implementation, testing, deployment and maintenance. Apply least privilege, defense in depth and secure defaults.

## 2. OWASP ASVS baseline

Use [OWASP Application Security Verification Standard (ASVS)](https://owasp.org/www-project-application-security-verification-standard/) as a verification checklist, together with project threat modeling—not as a substitute for it.

| Application profile | Default ASVS target |
|---|---|
| General internal or low-sensitivity apps | **Level 1** |
| Authentication, payments, sensitive PII, or multi-tenant products | **Level 2** minimum |
| High regulatory or extreme threat environments | **Level 3** with explicit approval and resourcing |

The project kickoff MUST record the chosen ASVS level in project documentation or an ADR. Releases SHOULD not regress below the agreed level without an approved exception.

## 3. Threat modeling

For sensitive features, identify:
- Assets and data being protected.
- Trust boundaries and entry points.
- Actors and likely abuse cases.
- Authorization requirements.
- External dependencies.
- Impact if confidentiality, integrity or availability fails.

Record material risks and mitigations. Revisit the model when architecture or data flows change.

## 4. Input and output handling

- Validate all untrusted input on the server.
- Enforce size, type, format and range limits.
- Use parameterized queries or safe ORM APIs.
- Encode output appropriately for its context.
- Avoid unsafe HTML rendering; sanitize only with a maintained sanitizer when rich HTML is required.
- Validate uploaded file type, size and content; do not trust filename or MIME header alone.
- Store uploads outside executable paths and scan where risk requires it.

Storage, upload flow, serving and processing rules for files: `backend/07-file-and-media-handling.md`.

## 5. Authentication and authorization

- Use the approved authentication model.
- Enforce authorization on every protected backend operation.
- Deny by default.
- Check object ownership and tenant scope.
- Rate-limit login, OTP, reset and other abuse-prone endpoints.
- Use secure password hashing.
- Define session/token expiry, revocation and recovery.
- Test horizontal and vertical privilege escalation.

## 6. Browser security

- Use HTTPS.
- Configure secure cookies.
- Assess CSRF risk when cookies authenticate requests.
- Set explicit CORS origins; do not use wildcard origins with credentials.
- Configure Content Security Policy where practical.
- Use security headers supported by the deployment stack.
- Avoid placing sensitive data in URLs, browser storage or client bundles.
- Use appropriate `SameSite`, `Secure` and `HttpOnly` cookie attributes.

## 7. Secrets and configuration

- Store secrets in a managed secrets service or protected environment configuration.
- Never commit secrets or paste them into tickets, chat or AI prompts.
- Rotate credentials after suspected exposure.
- Use separate credentials per environment and service.
- Restrict secret access to the minimum required.
- Scan repositories and CI output for accidental secret exposure.

## 8. API and infrastructure controls

- Apply rate limits and request body limits.
- Set outbound request timeouts.
- Mitigate **SSRF** on outbound HTTP: do not fetch arbitrary user-supplied URLs; allowlist hosts or URL patterns where feasible; block access to link-local, metadata, and private network ranges unless explicitly required and controlled.
- Restrict CORS and network access.
- Patch runtimes, operating systems and dependencies.
- Run services with non-root identities where practical.
- Restrict database and admin access.
- Protect admin endpoints with strong authorization and additional controls where appropriate.
- Verify webhook signatures and protect against replay.
- Use idempotency for high-impact operations.

## 9. Logging and privacy

- Do not log passwords, tokens, API keys, session IDs, payment card data or unnecessary personal data.
- Mask identifiers and sensitive fields.
- Restrict access and retention of logs.
- Log security-relevant events such as permission changes and failed authentication in a privacy-aware way.
- Define data retention, export and deletion behavior based on legal and business requirements.

Log structure, levels, redaction configuration and alerting: `engineering/09-observability.md`.

## 10. Dependency and supply-chain security

- Keep dependencies maintained.
- Review advisories and automated dependency alerts.
- Pin dependencies through lockfiles.
- Review package provenance and install scripts for high-risk packages.
- Remove unused packages.
- Do not automatically accept dependency updates without CI and review.

## 11. Security testing

At minimum, test:
- Authentication bypass.
- Authorization and ownership checks.
- Tenant isolation.
- Injection and validation boundaries.
- File upload restrictions.
- Rate limiting.
- CSRF/CORS behavior as applicable.
- Sensitive data exposure.
- Dependency and container vulnerabilities.

Map security tests to the project's agreed OWASP ASVS level and OWASP Top 10 where applicable.

## 12. Incident response

Document:
- Who receives security alerts.
- How to disable compromised credentials or integrations.
- How to rotate secrets.
- How to preserve relevant logs.
- How to assess affected data and users.
- Who approves customer/regulatory communication.
- How remediation is verified.

## 13. Security release gate

A release MUST NOT proceed with an unresolved critical security vulnerability or a known authorization bypass. High-risk exceptions require written approval, compensating controls and a remediation deadline.

## 14. Security checklist

Use for changes to sensitive features and before each release.

- [ ] The project's OWASP ASVS level is recorded, and the change does not regress below it (§2).
- [ ] Sensitive features have a current threat model with recorded risks and mitigations (§3).
- [ ] Untrusted input is validated on the server; queries are parameterized; output is encoded (§4).
- [ ] Every protected operation enforces authorization, ownership and tenant scope, denying by default (§5).
- [ ] Cookies, CORS, CSRF protection and security headers are configured for the deployment (§6).
- [ ] No secrets in code, logs, client bundles, tickets or AI prompts; secret scanning runs (§7).
- [ ] Outbound requests have timeouts and SSRF controls; webhooks verify signatures (§8).
- [ ] Logs contain no passwords, tokens or unnecessary personal data (§9).
- [ ] Dependency alerts are reviewed and the lockfile is committed (§10).
- [ ] Security tests cover the cases in §11 at the agreed ASVS level.
- [ ] The incident response contacts and steps in §12 are documented.
- [ ] No unresolved critical vulnerability or known authorization bypass is being released (§13).
