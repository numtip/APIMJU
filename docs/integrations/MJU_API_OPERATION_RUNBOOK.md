MJU API Platform — Operational Runbook (summary)

Purpose
- Operational guidance for on-call, Ops, and platform engineers managing MJU API Developer Platform.

1) Token rotation
- Policy: rotate production tokens on a regular cadence (e.g., 90 days) or immediately after suspected compromise.
- Steps:
  - Schedule rotation in maintenance window.
  - Create new token in Secret Manager and update `api_tokens_metadata.rotation_version`.
  - Update API Gateway and server-side adapter to accept new token (support dual-token window).
  - Monitor traffic for anomalies; revoke old token after grace period.

2) Onboarding procedure
- Steps:
  - Validate request and identity (SSO/email check).
  - Confirm DPIA if required.
  - Create `api_clients` entry and requestor record.
  - Provision token into Secret Manager with proper scope.
  - Record metadata and issuance event in `api_audit_logs`.
  - Provide secure instructions to requestor via portal dashboard (not token in email).

3) Revoke compromised credential
- Immediate steps:
  - Mark token as `revoked` in `api_tokens_metadata` and `api_admin_actions`.
  - Call Secret Manager revoke API and update Gateway deny list.
  - Notify stakeholders and open incident ticket.
  - Rotate dependent tokens if necessary and run verification tests.

4) Rate limit abuse handling
- Detection: monitoring alerts for high error rates or unusual traffic patterns per client.
- Response:
  - Temporarily throttle or apply stricter limits to affected client.
  - Contact client owner; require mitigation plan.
  - For repeated abuse, suspend client (`api_clients.status = suspended`).

5) Monitoring & alerting
- Metrics to monitor: requests/sec, error rate (4xx/5xx), P95/P99 latency, authentication failures, token usage anomalies.
- Alerts: P1 (platform down), P2 (SLA breached), P3 (elevated error rates). Integrate with PagerDuty/team rotation.

6) Backup & restore
- Back up DB daily (incremental) and maintain encrypted offsite backups.
- Audit logs archived to cold storage regularly.
- Test restore processes quarterly.

7) Disaster Recovery (DR)
- RTO/RPO planning: define per environment; minimally: portal backend RTO < 4 hours, data recovery RPO < 1 hour for critical systems.
- Document failover steps to secondary region or standby instance.

8) Maintenance workflow
- Publish maintenance windows and notify via status page and email.
- Run canary deploys and smoke tests before full rollout.

9) Playbook snippets (emergency revoke)
- Action: Emergency revoke token
  - UI: Admin emergency revoke → backend sets token metadata revoked → secret manager revoke → gateway deny list update → create audit log → notify incident channel

10) Runbook ownership
- Platform team owns the runbook; Security owns incident triage; Legal/Compliance owns retention and DPIA policies.
