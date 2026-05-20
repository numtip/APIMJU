# APIMJU Agent Brief

**Read Time:** 2-3 minutes
**Audience:** Claude agents & assistant personas
**Purpose:** Fast-path project context for low-token development

## The Project in 30 Seconds

APIMJU is a **university-scale API developer platform** (Maejo University). We're building a Next.js portal where developers can:
1. Request access to MJU's token-based REST API
2. View documentation, API catalog, and getting-started guides
3. Submit requests → admins approve → developers receive credentials (via secret manager, not email)

**Tech Stack:**
- **UI:** Next.js 15 (portal) + Astro (landing page)
- **Backend:** Node.js API routes (request mgmt, workflow)
- **Auth:** Server-only tokens (client gets nothing; all calls via `lib/mju-api.ts`)
- **Secret Storage:** Secret Manager (Vault/AWS/GCP) — NOT in code
- **Audit:** Append-only logs for compliance

## What's Already Done

✅ **Complete specs:** architecture, DB schema, UX wireframes, admin workflow, governance policy, operations runbook
✅ **Security model:** no secrets in repo, server-only token access, RBAC+MFA design
✅ **Code scaffolding:** server adapter (`lib/mju-api.ts`), portal pages (mock), health endpoint
✅ **Astro plan:** landing page structure & static generation approach

## Critical Constraints (NEVER break these)

1. **NO client-side secrets** — tokens stay server-only
2. **NO hardcoded credentials** — all tokens in Secret Manager or env vars
3. **NO changes to MJU auth** — we integrate, don't modify upstream
4. **NO production deploy** — dev/staging only during this phase
5. **NO vendor code in active context** — `vendor/apis-authention/` is reference, not a dependency

## Phase 1 Work (What You're Enabling)

| Task | Status | Priority |
|------|--------|----------|
| Replace mock Next.js pages with real forms/UI | Ready | P1 |
| Implement API routes (create request, get status) | Ready | P1 |
| Database: migrations for api_requests, api_tokens_metadata, api_audit_logs | Ready | P1 |
| Admin dashboard: scaffolding + approval workflow | Ready | P1 |
| Astro landing page: static markup + integration | Ready | P1 |
| Error handling & validation | Ready | P1 |
| Integration tests (mock Secret Manager) | Ready | P2 |

**NOT Phase 1:**
❌ Production Secret Manager
❌ Rate limiting (API Gateway ops)
❌ MFA enforcement
❌ Full monitoring/alerting

## How to Use Context Efficiently

### For Quick Answers

| Question | File | Read Time |
|----------|------|-----------|
| "What's the overall architecture?" | `docs/integrations/MJU_API_PLATFORM_ARCHITECTURE.md` (L1-80) | 2 min |
| "What pages do we need?" | `docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md` (L1-60) | 3 min |
| "What DB tables?" | `docs/integrations/MJU_API_DB_SCHEMA.md` (entire) | 5 min |
| "How does request approval work?" | `docs/integrations/MJU_API_ADMIN_WORKFLOW.md` (entire) | 5 min |
| "What governance rules apply?" | `docs/integrations/MJU_API_GOVERNANCE_POLICY.md` (summary section) | 2 min |
| "Any security gotchas?" | `docs/integrations/APIS_AUTHENTION_UPSTREAM_REVIEW.md` (L1-30) | 2 min |

### RTK Commands (Token-Efficient)

```bash
# Always use these to save tokens:
rtk read <file> --smart                 # 2-line summary of any file
rtk grep "RequestStatus" docs/          # Search without reading full files
rtk git log --oneline app/              # Recent app changes only
rtk deps                                # Dependencies overview
rtk gain                                # Token savings summary

# Never do:
find . -type f | xargs cat             # ❌ Too much context
cat docs/integrations/*.md | head -100 # ❌ Inefficient
grep -r "token" .                      # ❌ Will match secrets
```

## File Navigation Quick Reference

```
📍 Architecture & Security
  → MJU_API_PLATFORM_ARCHITECTURE.md (read L1-80 first)
  → MJU_API_GOVERNANCE_POLICY.md (for RBAC/audit rules)

📍 Pages & UX
  → MJU_API_SERVICE_PORTAL_BLUEPRINT.md (read L1-60 first)

📍 Database
  → MJU_API_DB_SCHEMA.md (entire; ~5 min)

📍 Workflows
  → MJU_API_ADMIN_WORKFLOW.md (entire; ~5 min)

📍 Operations
  → MJU_API_OPERATION_RUNBOOK.md (for edge cases)

📍 Implementation Patterns
  → lib/mju-api.ts (copy-paste server adapter pattern)
  → app/api/mju/health/route.ts (API route template)
  → app/mju-portal/page.tsx (page layout template)

📍 Reference (Use Sparingly)
  → vendor/apis-authention/ (UI lib review only)
  → docs/integrations/APIS_AUTHENTION_UPSTREAM_REVIEW.md (security issues)
```

## Token-Saving Systems Installed

| System | Status | Location | Command |
|--------|--------|----------|---------|
| **RTK 0.37.2** | ✅ Active | `/usr/local/bin/rtk` | Use `rtk <cmd>` for all shell work |
| **RTK Config** | ✅ Default | `~/.config/rtk/config.toml` | Auto-enabled; ignore vendor & node_modules |
| **Project Context Index** | ✅ Created | `docs/context/APIMJU_CONTEXT_INDEX.md` | Reference navigator |
| **Agent Brief** | ✅ Created | `docs/context/APIMJU_AGENT_BRIEF.md` | You are here |
| **Workflow Guide** | ✅ Created | `docs/context/APIMJU_LOW_TOKEN_WORKFLOW.md` | Agent commands & patterns |
| **MCP/Context Mode** | ❌ Not needed | — | RTK + doc structure sufficient |
| **Token Savior Hooks** | ❌ Not found | — | Not required for this workspace |

## Secret Handling (Critical)

**Dev Environment:**
```bash
# DO create .env.local (NEVER commit):
MJU_API_BASE_URL=https://sandbox.apis.mju.ac.th
MJU_API_TOKEN=test_token_xxxxx  # mock only

# DO mock Secret Manager in dev:
# Use `lib/mju-api.ts` which reads above env vars
```

**Production (Later Phase):**
```bash
# DO integrate real Secret Manager
# DO use env var injection from CI/CD
# DO audit all token access
# DO rotate regularly (runbook in ops doc)
```

## Common Agent Tasks

### "Build the request form" 
→ Read [MJU_API_SERVICE_PORTAL_BLUEPRINT.md](../integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md) section 2 (L40-100)
→ Copy pattern from `app/mju-portal/page.tsx`

### "Set up database"
→ Read [MJU_API_DB_SCHEMA.md](../integrations/MJU_API_DB_SCHEMA.md) (entire)
→ Create migrations for `api_requests`, `api_audit_logs`, `api_tokens_metadata`

### "Build admin approval workflow"
→ Read [MJU_API_ADMIN_WORKFLOW.md](../integrations/MJU_API_ADMIN_WORKFLOW.md) (entire)
→ Implement state machine: `pending` → `under_review` → `approved`/`rejected`

### "Check what's secure & what's not"
→ Read [MJU_API_GOVERNANCE_POLICY.md](../integrations/MJU_API_GOVERNANCE_POLICY.md) (L1-60)
→ Verify no plaintext secrets, no client-side tokens, proper audit logging

---

**Next Action:** Read [APIMJU_LOW_TOKEN_WORKFLOW.md](APIMJU_LOW_TOKEN_WORKFLOW.md) for agent commands & workflow patterns.
