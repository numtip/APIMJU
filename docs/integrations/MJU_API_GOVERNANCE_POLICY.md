MJU API Platform — Governance Policy (summary)

Objective
- Provide governance to ensure secure, auditable, and lawful use of MJU APIs across university units.

API ownership model
- Each API endpoint must have an assigned owner (team/department) and a documented contact person.
- Owners are responsible for: maintaining OpenAPI spec, defining sensitivity, setting default rate limits, and reviewing access requests for their endpoints.

Versioning & deprecation
- Semantic versioning (MAJOR.MINOR.PATCH). Maintain OpenAPI spec per version.
- Deprecation process: announce deprecation, publish migration guides, maintain compatibility shims where practical, and enforce retirement windows.

Approval & onboarding policy
- All requests for personal/sensitive data require DPIA and privacy officer sign-off.
- Multi-stakeholder approval required for sensitive endpoints (Admin + Data Owner + Privacy Officer).

PDPA / privacy controls
- Data minimization: only expose necessary fields; minimize PII in responses.
- Consent & lawful basis: ensure data access aligns with university policies and legal requirements.
- Logging & DPIA: record access events and DPIA outcomes; restrict export of PII.

Security & access controls
- RBAC model: roles include Requestor, Developer, Admin, DataOwner, Security, Operations.
- MFA required for Admin and DataOwner roles.
- Secret handling: tokens stored and rotated in Secret Manager; no plaintext in repo or emails.

Compliance & audits
- Periodic access reviews (quarterly) to validate active clients and scopes.
- Annual compliance audits for data-sensitive endpoints.

Incident reporting
- All security incidents affecting MJU API data must be reported according to university incident policy and escalated to security and legal teams.

Changelog & transparency
- Maintain a public changelog for API updates, with links to OpenAPI specs and deprecation notices.

Enforcement
- Non-compliant clients may be suspended pending remediation. Enforcement criteria documented and approved by governance committee.
