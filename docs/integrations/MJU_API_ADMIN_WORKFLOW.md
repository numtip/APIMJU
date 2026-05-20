MJU API Platform — Admin Workflow

Purpose
- Define operational workflows for administrators to review, approve, and provision API access requests, with auditability and safety for sensitive data.

Roles
- Requestor: submits request
- Admin: initial reviewer
- Privacy Officer / Data Owner: approves sensitive requests
- Ops: performs provisioning and secret management

Standard workflow
1. Submit: Requestor completes form; Portal Backend creates `api_requests` and notifies Admin queue.
2. Triage: Admin reviews request metadata and assigns to reviewer or escalates.
3. Review: Admin verifies technical details, checks data sensitivity, validates integration URL.
4. Approve / Request changes / Reject:
   - Request changes: Admin adds comment (`api_request_comments`) and moves status to `under_review`.
   - Approve: if non-sensitive, admin can approve; if sensitive, escalate.
   - Reject: set status to `rejected` and notify requestor with reason.
5. Provisioning: On approval, Ops creates client record in `api_clients`, creates token entry in Secret Manager and writes metadata to `api_tokens_metadata`.
6. Post-provision: log issuance in `api_audit_logs`, notify requestor via secure channel with instructions (NOT the token itself).

Multi-step approval for sensitive APIs
- For any request with `data_sensitivity` == 'sensitive' or endpoints mapped as sensitive:
  - Require 2 approvals: Admin + Data Owner/Privacy Officer
  - Policy review: ensure DPIA completed and signed off
  - Optionally require a security review or architecture sign-off

Expiration & revocation
- Tokens and access policies should include an `expires_at` value. Admin UI must display impending expirations and allow renewal requests.
- Revocation flow:
  - Admin marks token as `revoked` in `api_tokens_metadata` and executes secret manager revoke operation.
  - Create `api_audit_logs` entry and notify stakeholders.
- Emergency revoke:
  - Immediate action: Admin triggers revoke via emergency UI; propagate to API Gateway to block traffic and update deny lists.
  - Incident tickets and post-incident review required.

Audit requirements
- Every admin action must be recorded in `api_admin_actions` and `api_audit_logs` with actor, timestamp, and rationale.
- Retain comments and actions for investigation and compliance.

Notification workflow
- Events to notify: request submitted, request assigned, request approved/rejected/changed, token issued, token revoked, access expiry warning.
- Channels: secure email (org mail), internal ticketing system, admin dashboard banners. Tokens never sent via plain email.

Operational guardrails
- Enforce RBAC: only authorized admin roles can approve or provision.
- Require MFA for admin accounts and require justification for emergency revokes.
- All provisioning steps require a human-in-the-loop for high-sensitivity endpoints, with audit trail.
