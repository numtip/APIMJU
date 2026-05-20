MJU API Platform — Architecture Overview

Purpose
- Define a production-ready, university-scale architecture for the MJU API Developer Platform. Focus on security, separation of concerns, operational resilience, and auditability.

Core components
- Portal UI: developer-facing web app (Next.js) — purely presentation; no direct upstream tokens.
- Portal Backend: server-side application handling requests, DB, admin workflows, notifications, and provisioning orchestration.
- Server-side Adapter (lib/mju-api): centralized HTTP client for MJU API; reads `MJU_API_BASE_URL` and `MJU_API_TOKEN` from Secret Manager via runtime env; applies timeouts, retries, and error mapping.
- API Gateway / Proxy: enforces rate limits, routing, authentication, and observability (e.g., Kong/NGINX/API Gateway).
- Secret Manager: secure storage for tokens and client credentials (HashiCorp Vault, AWS Secrets Manager, GCP Secret Manager).
- Audit Logging Service: immutable append-only logs for security and compliance (ELK/EFK + cold storage).
- Monitoring & Tracing: metrics (Prometheus), tracing (OpenTelemetry), dashboards (Grafana), alerting (PagerDuty).
- Sandbox Environment: isolated base URL and dataset for developer testing.

Text architecture diagram

  [Portal UI] <--HTTPS--> [Portal Backend] <---> [DB (requests, audit)]
                                 |
                                 +--> [Secret Manager]
                                 |
                                 +--> [API Gateway / Proxy] <---> [Server-side Adapter] <--HTTPS--> [MJU API]
                                 |
                                 +--> [Monitoring / Logging / Tracing]

Request lifecycle (summary)
1. Developer submits API access request via Portal UI (SSO-authenticated).
2. Portal Backend validates input, records `api_requests` row, and notifies admins.
3. Admins review in Admin UI; multi-step approval for sensitive endpoints.
4. On approval, provisioning workflow registers client and stores credential metadata in Secret Manager and `api_tokens_metadata`; an issuance event is logged in `api_audit_logs`.
5. Requestor notified via secure channel; request status updated.

Token lifecycle (summary)
- Issuance: token metadata created in `api_tokens_metadata`; secret value stored only in Secret Manager.
- Rotation: automated rotation schedule with phased rollover; new token written to Secret Manager, clients reconfigured, old token revoked after grace period.
- Revocation: immediate mark in `api_tokens_metadata` and propagate to gateway/adapter deny lists; audit log entry created.

Incident / Revocation flow
1. Detection (monitoring alert / manual report).
2. Triage: classify severity, notify incident responders.
3. Containment: revoke affected tokens, block IPs at gateway, isolate provisioning workflow.
4. Remediation: rotate keys, audit access, patch vulnerabilities.
5. Recovery: restore services, verify integrity, close incident with post-mortem.

Security constraints
- Never surface secret values in UI, logs, or notifications.
- Enforce TLS everywhere; enforce HSTS on Portal UI and API Gateway.
- Admin actions require RBAC + MFA.

Notes
- This document is architecture guidance and intentionally omits implementation-specific credentials or provisioning scripts.
