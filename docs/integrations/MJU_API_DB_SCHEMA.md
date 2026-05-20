MJU API Platform — DB Schema (recommended)

Notes
- SQL-first design (Postgres recommended). All PII stored with classification tags and encryption-at-rest. Use FK constraints and indexes for common queries. Retention policies enforced via scheduled jobs.

Tables (summary)

1) api_requests
- Purpose: store developer access requests
- Columns:
  - id UUID PRIMARY KEY
  - requestor_name TEXT
  - requestor_email TEXT INDEX
  - system_name TEXT
  - department TEXT
  - contact_name TEXT
  - contact_phone TEXT
  - purpose TEXT
  - endpoints JSONB  -- list of requested endpoint ids
  - data_sensitivity TEXT -- ENUM('public','internal','personal','sensitive') INDEX
  - integration_url TEXT
  - expected_traffic JSONB
  - status TEXT -- ENUM('pending','under_review','approved','rejected','revoked') INDEX
  - created_at TIMESTAMP WITH TIME ZONE DEFAULT now() INDEX
  - updated_at TIMESTAMP WITH TIME ZONE
  - retention_policy TEXT -- optional pointer

Indexes: requestor_email, status, created_at, data_sensitivity

2) api_request_comments
- Purpose: comments & review notes for a request
- Columns:
  - id BIGSERIAL PRIMARY KEY
  - request_id UUID REFERENCES api_requests(id) INDEX
  - author TEXT
  - author_role TEXT -- ENUM('requestor','admin','system')
  - comment TEXT
  - created_at TIMESTAMP WITH TIME ZONE DEFAULT now()

3) api_clients
- Purpose: registered client applications (logical)
- Columns:
  - id UUID PRIMARY KEY
  - client_name TEXT
  - owner_email TEXT INDEX
  - department TEXT
  - created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
  - status TEXT -- ENUM('active','suspended','deleted') INDEX
  - metadata JSONB

4) api_tokens_metadata
- Purpose: token metadata stored in DB; secret value stored only in Secret Manager
- Columns:
  - id UUID PRIMARY KEY
  - client_id UUID REFERENCES api_clients(id) INDEX
  - token_id TEXT UNIQUE INDEX -- opaque id for lookup
  - issued_by TEXT
  - issued_at TIMESTAMP WITH TIME ZONE DEFAULT now()
  - expires_at TIMESTAMP WITH TIME ZONE NULLABLE
  - revoked_at TIMESTAMP WITH TIME ZONE NULLABLE
  - status TEXT -- ENUM('active','rotated','revoked','expired') INDEX
  - scope JSONB -- allowed endpoints or roles
  - rotation_version INT DEFAULT 1
  - last_rotation TIMESTAMP WITH TIME ZONE

Retention: do not store secrets; keep metadata and audit trail per retention policy

5) api_audit_logs
- Purpose: immutable audit trail for security and compliance
- Columns:
  - id BIGSERIAL PRIMARY KEY
  - timestamp TIMESTAMP WITH TIME ZONE DEFAULT now() INDEX
  - actor TEXT -- user or system
  - actor_role TEXT
  - action TEXT -- e.g., 'request.create','admin.approve','token.issue','token.revoke'
  - target_type TEXT -- e.g., 'request','token','client'
  - target_id TEXT
  - details JSONB -- structured context (PII redacted)

Retention & Integrity: replicate audit logs to append-only storage and cold backups; retention 1+ years for general logs, extend per policy

6) api_rate_limits
- Purpose: track per-client rate limit state for enforcement & analytics
- Columns:
  - client_id UUID REFERENCES api_clients(id) PRIMARY KEY
  - window_start TIMESTAMP WITH TIME ZONE
  - requests_count INT
  - burst_bucket_state JSONB
  - last_request_at TIMESTAMP WITH TIME ZONE

7) api_endpoint_catalog
- Purpose: catalog of endpoints and metadata
- Columns:
  - id TEXT PRIMARY KEY -- stable endpoint id
  - path TEXT
  - group TEXT
  - description TEXT
  - owner TEXT -- team or department
  - contact_email TEXT
  - sensitivity TEXT -- ENUM('public','internal','personal','sensitive') INDEX
  - default_rate_limit JSONB -- e.g., {"rps":1, "rpm":60}
  - sla JSONB -- e.g., {"p95_ms":200, "availability":0.9995}
  - version TEXT
  - status TEXT -- ENUM('active','deprecated','retired') INDEX
  - sandbox_available BOOLEAN DEFAULT false
  - created_at TIMESTAMP WITH TIME ZONE

8) api_access_policies
- Purpose: explicit access policies mapping clients to endpoints/roles
- Columns:
  - id UUID PRIMARY KEY
  - client_id UUID REFERENCES api_clients(id) INDEX
  - endpoint_id TEXT REFERENCES api_endpoint_catalog(id) INDEX
  - allowed_scopes JSONB
  - expires_at TIMESTAMP WITH TIME ZONE NULLABLE
  - created_at TIMESTAMP WITH TIME ZONE DEFAULT now()

9) api_admin_actions
- Purpose: track admin workflow actions (approve/reject/assign)
- Columns:
  - id BIGSERIAL PRIMARY KEY
  - request_id UUID REFERENCES api_requests(id) INDEX
  - admin_user TEXT
  - action TEXT -- ENUM('approve','reject','request_changes','escalate','revoke')
  - reason TEXT
  - created_at TIMESTAMP WITH TIME ZONE DEFAULT now()

Status enums (concise)
- request.status: pending, under_review, approved, rejected, revoked
- token.status: active, rotated, revoked, expired
- client.status: active, suspended, deleted
- endpoint.status: active, deprecated, retired

Indexes & performance
- Primary queries: by requestor_email, status, created_at, client_id, token_id, endpoint_id
- Use partial indexes for active tokens and active clients
- Consider partitioning `api_audit_logs` by month for large volumes

PII classification & handling
- Mark columns containing PII with metadata; encrypt at rest and restrict access via DB roles
- Redact or hash direct identifiers in logs and non-essential tables

Retention considerations
- Requests & metadata: 1–3 years depending on university policy
- Audit logs: 1+ year (security) to 7 years (compliance) as needed
- Token metadata: retain after revocation for audit, but allow purge after policy period
