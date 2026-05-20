# APIMJU Context Index

**Last Updated:** 2026-05-20
**Purpose:** Lightweight, token-efficient project reference for agent-first development

## Project Overview

- **Name:** APIMJU (Maejo University API Developer Platform)
- **Core Tech:** Next.js 15 (App Router) + Astro (landing page layer)
- **Stage:** Pre-implementation (architecture & specs complete; feature dev to start)
- **Token Constraint:** Low-token, agent-first workflow required

## Project Boundaries

### ✅ In Scope

- **Portal UI (Next.js):** Server-side rendering, mock pages for onboarding flow
- **Portal Backend:** Request management, admin workflows (placeholder only)
- **Server-side Adapter (`lib/mju-api.ts`):** Centralized HTTP client for MJU API calls (tokens kept server-only)
- **Astro Landing Page:** Static/hybrid marketing layer (separate from Next.js portal)
- **Documentation & Specifications:** Complete architecture, DB schema, governance, operations runbooks

### ❌ Not In Scope

- Direct changes to MJU's auth system
- Hardcoded tokens or credentials in code
- Client-side API calls (tokens must remain server-only)
- Production deployment
- Vendor code (`vendor/apis-authention/`) — reference only, not active

### ⚠️ Constraints

- No plaintext secrets in repo or logs
- No client-side token exposure
- Admin actions require RBAC + MFA (design phase)
- Compliance: DPIA required for PII/sensitive data endpoints

## Directory Structure

```
/mnt/f/projectAi/apimju/
├── app/                          # Next.js App Router
│   ├── api/mju/health/route.ts   # Health check endpoint
│   └── mju-portal/               # Portal UI pages
│       ├── page.tsx              # Portal home
│       ├── request/page.tsx      # API access request form
│       ├── status/page.tsx       # Request status tracker
│       ├── catalog/page.tsx      # API catalog
│       ├── getting-started/page.tsx
│       ├── faq/page.tsx
│       └── contact/page.tsx
├── docs/
│   ├── integrations/             # Architecture & specs (WITNESS files)
│   │   ├── MJU_API_PLATFORM_ARCHITECTURE.md
│   │   ├── MJU_API_SERVICE_PORTAL_BLUEPRINT.md
│   │   ├── MJU_API_DB_SCHEMA.md
│   │   ├── MJU_API_ADMIN_WORKFLOW.md
│   │   ├── MJU_API_OPERATION_RUNBOOK.md
│   │   ├── MJU_API_GOVERNANCE_POLICY.md
│   │   ├── APIS_AUTHENTION_UPSTREAM_REVIEW.md
│   │   └── APIMJU_ASTRO_LANDING_PLAN.md
│   └── context/                  # Token-efficient references (THIS FOLDER)
│       ├── APIMJU_CONTEXT_INDEX.md (you are here)
│       ├── APIMJU_AGENT_BRIEF.md
│       └── APIMJU_LOW_TOKEN_WORKFLOW.md
├── lib/
│   └── mju-api.ts                # Server-side API adapter
└── vendor/
    └── apis-authention/          # External UI reference (upstream)
```

## Key Files & Their Purposes

| File | Purpose | Status | Token Ref |
|------|---------|--------|-----------|
| `docs/integrations/MJU_API_PLATFORM_ARCHITECTURE.md` | System design, security, component separation | Complete | Use for architecture questions |
| `docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md` | Portal UX, page structure, form fields | Complete | Use for UI/UX decisions |
| `docs/integrations/MJU_API_DB_SCHEMA.md` | Database table structure (requests, tokens, audit logs) | Complete | Ref for backend implementation |
| `docs/integrations/MJU_API_ADMIN_WORKFLOW.md` | Admin approval process, notification logic | Complete | Ref for workflow implementation |
| `docs/integrations/MJU_API_OPERATION_RUNBOOK.md` | Ops procedures: onboarding, rotation, revocation, incident response | Complete | Ref for operational tasks |
| `docs/integrations/MJU_API_GOVERNANCE_POLICY.md` | Security, compliance, RBAC, audit requirements | Complete | Ref for policy enforcement |
| `docs/integrations/APIS_AUTHENTION_UPSTREAM_REVIEW.md` | Review of vendor UI component library (security issues noted) | Complete | Reference only; don't import directly |
| `docs/integrations/APIMJU_ASTRO_LANDING_PLAN.md` | Astro landing page + static site generation plan | Complete | Ref for Astro setup |
| `lib/mju-api.ts` | Server-side HTTP adapter with timeout & error mapping | Complete | Use as template for API calls |
| `app/mju-portal/*` | Portal page stubs (mock/placeholder) | Scaffolded | Ready for implementation |
| `app/api/mju/health/route.ts` | Health check endpoint | Implemented | Template for API routes |

## Token-Saving Reference Strategy

### Use These Files for Questions

**Architecture/Design Questions:**
→ `docs/context/APIMJU_AGENT_BRIEF.md` (2-3 min read)

**Implementation Details:**
→ Check file table above; navigate directly to relevant spec

**Full Deep Dive:**
→ `docs/integrations/` files (each ~1-5 min focused read)

### Do NOT Read Repeatedly

- ❌ Entire `docs/integrations/*.md` files unless specific question requires it
- ❌ Vendor code unless specifically needed for UI reference
- ❌ Full architecture when agent brief exists

### Use RTK Commands

```bash
# Token-efficient reads:
rtk read docs/integrations/MJU_API_PLATFORM_ARCHITECTURE.md --smart    # 2-line summary
rtk deps                                                                  # Show dependencies
rtk git log --oneline                                                     # Recent changes
rtk grep "endpoint" docs/integrations/                                   # Search specs

# Do NOT use:
# - cat/full-read of large files
# - Repeated reads of same doc
# - Vendor code unless needed
```

## Current State

### Completed (Pre-Dev)

✅ Architecture & security model defined
✅ Database schema specified
✅ API adapter pattern established (`lib/mju-api.ts`)
✅ Portal UX / wireframes designed
✅ Admin workflow & governance documented
✅ Astro landing page plan created
✅ Upstream dependency (vendor) reviewed for security issues

### TODO (Phase 1: Development)

⚠️ Next.js pages: replace mock stubs with real forms/UI
⚠️ Backend API routes: implement request creation, status queries
⚠️ Database layer: migrations & queries for `api_requests`, `api_tokens_metadata`, `api_audit_logs`
⚠️ Admin panel: scaffolding + approval workflow
⚠️ Astro landing page: static markup + data integration
⚠️ Secret Manager integration: placeholder only (will be env var in dev)
⚠️ Monitoring/Logging: placeholder integration points

### Not Needed Yet (Post-Phase 1)

❌ Production Secret Manager setup
❌ API Gateway rate limiting (ops phase)
❌ MFA/RBAC admin enforcement (security hardening phase)
❌ Full monitoring/alerting (post-launch)

## Token Targets & Limits

**RTK Configuration:** `/root/.config/rtk/config.toml`
- Telemetry: disabled
- Tracking: enabled (90-day history)
- Ignore: node_modules, vendor, .git, *.lock files

**Workspace-Level RTK (if created):** `.rtk/config.toml` (to be created)
- Project-specific smart summaries
- File reading cache hints
- Command shortcuts for common agent workflows

## Next Steps for Agent Workflows

1. **Read APIMJU_AGENT_BRIEF.md** → Quick architecture & scope overview
2. **Read APIMJU_LOW_TOKEN_WORKFLOW.md** → Agent commands & patterns
3. **Use rtk to read context docs** → Only when needed
4. **Check copilot-instructions.md** (if present) → Agent-specific rules

---

**For Setup Details & Token-Saving Systems Status**, see [APIMJU_AGENT_BRIEF.md](APIMJU_AGENT_BRIEF.md)
**For Recommended Agent Workflow**, see [APIMJU_LOW_TOKEN_WORKFLOW.md](APIMJU_LOW_TOKEN_WORKFLOW.md)
