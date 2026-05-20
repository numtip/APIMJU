# APIMJU Astro Landing Page Plan

**Document Purpose**: Define additive Astro integration for public landing/docs layer without displacing existing Next.js core system.

**Status**: Planning  
**Version**: 1.0  
**Last Updated**: 2026-05-20

---

## Executive Summary

This document clarifies the architectural relationship between:
- **Next.js** (core system — remains unchanged)
- **Astro** (new public layer — additive only)

**Key Principle**: Astro is NOT a replacement for Next.js. It is a lightweight, separate public-facing static site that links to the secure Next.js portal.

---

## 1. System Architecture Overview

### Current State (Unchanged)

The existing **Next.js application** (`/mnt/f/projectAi/apimju`) remains the production system:

```
Next.js (Core System)
├── app/
│   ├── api/
│   │   ├── mju/health/route.ts          ← API health check
│   │   ├── mju/sso/callback/route.ts    ← SSO workflow (future)
│   │   └── [other backend routes]
│   ├── mju-portal/
│   │   ├── page.tsx                     ← Portal landing
│   │   ├── request/page.tsx             ← Request access form
│   │   ├── status/page.tsx              ← Request status
│   │   ├── catalog/page.tsx             ← API catalog
│   │   ├── getting-started/page.tsx     ← Developer guide
│   │   ├── faq/page.tsx                 ← FAQ
│   │   └── contact/page.tsx             ← Contact admin
├── lib/
│   └── mju-api.ts                       ← Server-side adapter (secrets safe)
├── docs/integrations/                   ← Architecture & governance docs
└── [other backend, DB, auth]

Responsibilities:
✅ Portal UI (authenticated)
✅ Admin workflows
✅ Access request processing
✅ API adapter & token management
✅ Audit logging
✅ Database operations
✅ Server-side only credential handling
```

### New Addition (Astro)

A separate **Astro static site** will be added at `/mnt/f/projectAi/apimju/astro-landing`:

```
Astro (Public Landing Layer)
├── astro.config.mjs
├── package.json
├── public/                              ← Static assets
├── src/
│   ├── components/                      ← Reusable UI blocks
│   ├── layouts/                         ← Page templates
│   ├── pages/                           ← Public routes
│   │   ├── index.astro                  ← Home/intro
│   │   ├── features.astro               ← Features overview
│   │   ├── pricing.astro                ← Pricing/tiers
│   │   ├── docs-intro.astro             ← Docs preview
│   │   ├── security.astro               ← Security policy
│   │   └── [public pages]
│   └── styles/                          ← CSS modules
└── dist/                                ← Static build output

Responsibilities:
✅ Public landing page
✅ Feature overview
✅ Docs introduction (static snippets)
✅ Security & governance summaries
✅ CTAs to Next.js portal
✅ SEO-optimized static content
```

---

## 2. System Boundary & Integration Points

### What Stays in Next.js (No Migration)

| Component | Location | Reason |
|-----------|----------|--------|
| **Authentication** | `lib/mju-api.ts` | Requires server-side secrets |
| **Admin Workflows** | `app/api/mju/*` | Requires database & session management |
| **Request Processing** | Portal backend | Multi-step approval + DB operations |
| **API Adapter** | `lib/mju-api.ts` | Token handling (never expose to client) |
| **Audit Logging** | Backend DB layer | Compliance & security critical |
| **Secret Management** | Environment variables | Never exposed to static site |
| **Secure Portal** | `/app/mju-portal/*` | Authenticated user workflows |

### What Moves to Astro (New Public Layer)

| Content | Location | Purpose |
|---------|----------|---------|
| **Landing Page** | `astro-landing/src/pages/index.astro` | Public introduction |
| **Feature Overview** | `astro-landing/src/pages/features.astro` | What is MJU API? |
| **Pricing/Tiers** | `astro-landing/src/pages/pricing.astro` | Access levels |
| **Security Summary** | `astro-landing/src/pages/security.astro` | Governance highlights |
| **Docs Preview** | `astro-landing/src/pages/docs-intro.astro` | Static doc snippets (no live data) |
| **Contact Form** | `astro-landing/src/pages/contact.astro` | Email collection (serverless function) |

### Integration Points (CTAs & Links)

```
Astro Landing                    Next.js Portal
┌─────────────┐                ┌──────────────────┐
│ index.astro │                │ /mju-portal      │
│  - Hero     │                │ (public start)   │
│  - CTA ────────────────────→ │                  │
│    "Get Started"             │                  │
└─────────────┘                └──────────────────┘
     ↓                                ↓
  Static                       Authenticated Routes
  (no SSO)                      (SSO redirect)
                                   ↓
                            /mju-portal/request
                            (Access request form)
                            
                                   ↓
                            Backend Workflows
                            (admin, db, audit)
```

---

## 3. Deployment & Routing Options

### Option A: Separate Domains (Recommended for SEO & CDN)

```
Public Landing (Astro):        https://apis.mju.ac.th/
  └─ Built to: astro-landing/dist/
  └─ Deployed: Netlify / Vercel Static / CloudFront
  
Secure Portal (Next.js):       https://portal.apis.mju.ac.th/
  └─ Routes: /mju-portal/*
  └─ Deployed: Vercel / AWS EC2 / Self-hosted
  
Astro CTA Links:               → "https://portal.apis.mju.ac.th/mju-portal"
```

**Pros**:
- ✅ Astro static site can be cached globally (CDN)
- ✅ Next.js backend separate from static content
- ✅ Independent scaling & deployment
- ✅ SEO-friendly (static site for crawlers)
- ✅ No server resources for public content

**Cons**:
- ⚠️ Separate domain management
- ⚠️ CORS configuration needed for Astro → Next.js requests

---

### Option B: Reverse Proxy (Same Domain, Single Deployment)

```
https://apis.mju.ac.th/
  ├─ /               → Astro landing (proxy to Astro server/CDN)
  ├─ /features       → Astro static
  ├─ /security       → Astro static
  └─ /mju-portal/*   → Next.js portal (proxy to Next.js server)
      ├─ /request
      ├─ /status
      ├─ /catalog
      └─ /api/*      → Backend routes

Reverse Proxy (NGINX / CloudFlare):
  - Location / → Astro Static (cache 7d)
  - Location /mju-portal → Next.js (cache 0s, auth required)
  - Location /api → Next.js (no cache, protected)
```

**Pros**:
- ✅ Single domain (simpler URLs)
- ✅ No CORS issues
- ✅ Unified branding experience
- ✅ Easier for users (one URL to remember)

**Cons**:
- ⚠️ Slightly more complex reverse proxy config
- ⚠️ Astro static content and Next.js backend on same infrastructure

---

### Option C: Hybrid (Recommended for Production)

```
CDN-Static (Cloudflare / CloudFront):
  - Host Astro build (astro-landing/dist/)
  - Cache public pages: 7 days
  - Serve at: https://apis.mju.ac.th/

Application Server (Next.js):
  - Host portal + backend at: https://app.apis.mju.ac.th/
  - Protected by auth
  - Cache: minimal (session-aware)

Routing Logic:
  - /features, /security, /docs-intro → CDN (Astro)
  - /mju-portal/* → Application server (Next.js)
  - /api/* → Application server (Next.js)
```

**Best of both worlds**: Static content globally cached, app server handles dynamic/auth.

---

## 4. Development & Deployment Workflow

### Directory Structure

```
/mnt/f/projectAi/apimju/
├── app/                        ← Next.js (UNCHANGED)
├── lib/                        ← Next.js helpers (UNCHANGED)
├── docs/integrations/          ← Architecture docs
│   ├── APIMJU_ASTRO_LANDING_PLAN.md     ← This file
│   ├── MJU_API_PLATFORM_ARCHITECTURE.md
│   └── [other docs]
├── astro-landing/              ← NEW: Astro public site
│   ├── astro.config.mjs
│   ├── package.json
│   ├── src/
│   │   ├── pages/
│   │   │   ├── index.astro     ← Home
│   │   │   ├── features.astro
│   │   │   ├── security.astro
│   │   │   └── docs-intro.astro
│   │   ├── components/         ← Reusable blocks
│   │   ├── layouts/            ← Page templates
│   │   └── styles/
│   └── dist/                   ← Build output
├── vendor/
│   └── apis-authention/        ← Reference code (UI patterns only)
└── package.json                ← Next.js deps (UNCHANGED)
```

### Local Development

```bash
# Terminal 1: Next.js portal (port 3000)
cd /mnt/f/projectAi/apimju
npm run dev
# Opens: http://localhost:3000/mju-portal

# Terminal 2: Astro landing (port 3030)
cd /mnt/f/projectAi/apimju/astro-landing
npm run dev
# Opens: http://localhost:3030

# Local testing:
# - Landing: http://localhost:3030
# - Portal: http://localhost:3000/mju-portal
# - Cross-domain CTAs work via full URLs
```

### Build & Deployment

```bash
# Build Astro static site
cd astro-landing && npm run build
# Output: ./dist/ (ready for CDN)

# Build Next.js (unchanged)
npm run build
# Output: .next/ (deploy to App Server)

# Deployment pipelines:
# - Astro: Push ./astro-landing/dist → CDN / Static Hosting
# - Next.js: Push . → App Server (Vercel, etc.)
```

---

## 5. Security Guardrails

### Enforce Boundaries (Critical)

#### ❌ DO NOT in Astro

- ❌ Hardcode any credentials, tokens, or API keys
- ❌ Call MJU API endpoints directly (not public)
- ❌ Implement authentication or session management
- ❌ Store sensitive data in Astro environment
- ❌ Copy auth/SSO service code from vendor/apis-authention
- ❌ Expose internal portal routes publicly
- ❌ Bypass Next.js server-side adapter

#### ✅ DO in Astro

- ✅ Static pages with public content
- ✅ Link to Next.js portal routes
- ✅ Use public-domain CTAs ("Get Started" → portal.apis.mju.ac.th/mju-portal)
- ✅ Reuse UI components (after audit for hardcoded secrets)
- ✅ Reference architecture docs (read-only)
- ✅ Embed public documentation snippets
- ✅ Use serverless functions for form submission (email collection only)

#### ✅ DO in Next.js (unchanged)

- ✅ All authentication & SSO
- ✅ API adapter (lib/mju-api.ts)
- ✅ Admin workflows
- ✅ Database operations
- ✅ Audit logging
- ✅ Secret management
- ✅ Protected portal routes

---

## 6. Component Reuse from vendor/apis-authention

### Safe to Adapt (Astro Landing)

| Component | Source | Astro Usage | Security Check |
|-----------|--------|-------------|-----------------|
| **Header/Nav** | `src/components/layouts/` | Landing navigation | ✅ No secrets |
| **Footer** | `src/components/layouts/` | Landing footer | ✅ No secrets |
| **Hero Section** | `src/components/` | Landing hero | ✅ No secrets |
| **Feature Card** | `src/components/` | Feature overview | ✅ No secrets |
| **Tailwind Styles** | `vite.config.js` | Astro styling | ✅ No secrets |
| **Form Input** | `src/components/forms/` | Contact form (no auth) | ⚠️ Remove API calls |

### NOT to Copy (Too Risky)

| Component | Source | Reason |
|-----------|--------|--------|
| **mjuSso.jsx** | `src/services/` | Hardcoded Bearer token |
| **ApiReference** | `src/components/` | Calls protected endpoints |
| **SecurityLogs** | `src/components/` | Accesses admin data |
| **RegistrationForm** | `src/components/forms/` | Submission endpoint requires auth |
| **AuthContext** | `src/providers/` | Can't work without backend |

**Rule**: If a component calls an API endpoint or uses environment secrets, don't copy to Astro. Reference the pattern, build securely from scratch.

---

## 7. Content Boundaries

### Astro Landing Content

**Public (Static)**:
- What is MJU API? (overview)
- API access tiers (Public, Internal, Personal, Sensitive)
- Key features (SSO, rate limiting, audit logging)
- Security governance summary (link to docs)
- Getting started workflow (high-level steps)
- FAQ (common questions)
- Contact form (email collection only)
- Links to portal, documentation, admin contact

**NOT Public**:
- Live API catalog (fetch from Next.js)
- Request status tracking
- Admin dashboard
- Approval workflows
- Audit logs
- Sensitive endpoint list
- Token management

### Next.js Portal Content

**Authenticated Only** (SSO required):
- Full API catalog with sensitivity labels
- Personal request history & status
- API documentation with live examples
- Token management (issue, rotate, revoke)
- Admin approval dashboard
- Audit log viewer
- Access policy management

---

## 8. Future Scaling & Maintenance

### Phase 1: Initial Setup (Now)

- [ ] Create `/astro-landing/` directory structure
- [ ] Set up Astro project with Tailwind CSS
- [ ] Build landing page (index.astro)
- [ ] Build feature & security pages
- [ ] Add navigation links to Next.js portal
- [ ] Document deployment process

### Phase 2: Optimization (Optional)

- [ ] Set up CDN caching headers
- [ ] Add SEO metadata (OpenGraph, sitemap)
- [ ] Implement analytics (without tracking PII)
- [ ] Add contact form with email backend
- [ ] A/B test landing page copy

### Phase 3: Scale (Production)

- [ ] Deploy Astro to CDN (Netlify / Vercel Static)
- [ ] Configure reverse proxy (NGINX / CloudFlare)
- [ ] Monitor traffic & performance
- [ ] Update content quarterly
- [ ] Keep Next.js portal isolated & secure

### Maintenance Checklist

```markdown
Quarterly:
- [ ] Update Astro dependencies
- [ ] Review public content for accuracy
- [ ] Check links to portal (no broken CTAs)
- [ ] Audit for any hardcoded secrets in Astro build
- [ ] Review security governance docs for changes

Annually:
- [ ] Major security audit
- [ ] Content refresh & redesign
- [ ] Technology stack review
- [ ] Disaster recovery drill
```

---

## 9. Decision Log

### Why Astro (Not Next.js for Landing)?

| Criteria | Astro | Next.js |
|----------|-------|---------|
| **Static Page Speed** | ⭐⭐⭐⭐⭐ Fast | ⭐⭐⭐ Slower |
| **CDN Friendly** | ✅ Perfect | ⚠️ Requires ISR |
| **Build Size** | ~10 KB | ~50+ KB |
| **SEO** | ✅ Optimal | ✅ Good |
| **Zero JS by Default** | ✅ Yes | ❌ No |
| **Cost** | 💰 Cheap | 💰 Moderate |
| **Separation** | ✅ Clear boundary | ⚠️ Blurred |

**Decision**: Astro is purpose-built for static content sites. Keeps landing separate from secure portal logic.

### Why NOT Replace Next.js?

1. **Security**: Next.js server handles secrets safely; replacing with Astro would expose infrastructure
2. **Complexity**: Admin workflows, DB operations require full backend
3. **Proven**: Next.js core system is already designed for this project
4. **Cost**: Separate static site is cheaper to host
5. **Maintenance**: Clear separation = easier debugging & updates

---

## 10. Deployment Checklist

### Pre-Production (Astro)

- [ ] No hardcoded secrets in astro-landing/
- [ ] All Next.js portal links verified (test URLs)
- [ ] CSS/assets minified & optimized
- [ ] Mobile responsive tested
- [ ] Lighthouse score >90
- [ ] No API calls to restricted endpoints
- [ ] Environment variables documented (.env.example)

### Production (Astro)

- [ ] Deploy to CDN with 7-day cache
- [ ] Set up 404 error page
- [ ] Configure HTTPS
- [ ] Add security headers (CSP, X-Frame-Options, etc.)
- [ ] Monitor 404 errors & broken links
- [ ] Set up analytics (privacy-compliant)

### Portal (Next.js — Unchanged)

- [ ] Continue existing deployment process
- [ ] No changes to auth, API adapter, or database layer
- [ ] Verify SSO integration works
- [ ] Maintain audit logging
- [ ] Backup database regularly

---

## 11. Communication Plan

### For Stakeholders

> **MJU API Platform Update (May 2026)**
> 
> We're adding a lightweight public landing page (Astro) to introduce the API platform to developers. This is a **separate, public-facing website** that links to the secure portal.
> 
> - **No changes** to the existing portal, authentication, or admin workflows
> - **Improved**: First-time visitors see professional overview before portal access
> - **Security**: Public site is static; all authentication remains in Next.js portal
> - **Deployment**: Landing page can be updated independently without affecting portal

### For Developers

> **Integration Note**: 
> 
> - Astro landing: `/astro-landing/` (public, CDN-deployed)
> - Next.js portal: `/` (secure, app-server deployed)
> - No shared credentials between the two
> - If you need to add a portal feature, edit `/app/mju-portal/*` (Next.js)
> - If you need to update landing page, edit `/astro-landing/src/pages/*` (Astro)

---

## Summary

| Aspect | Decision |
|--------|----------|
| **Next.js Status** | ✅ Remains core system — NO CHANGES |
| **Astro Role** | 📄 Additive public landing layer only |
| **Auth & Secrets** | 🔒 Stay in Next.js; never exposed to Astro |
| **Admin Workflows** | 📊 Stay in Next.js backend; not exposed |
| **Integration** | 🔗 Astro CTAs link to Next.js portal routes |
| **Deployment** | 🚀 Separate: Astro to CDN, Next.js to app server |
| **Security Boundary** | 🛡️ Strict separation enforced in code & architecture |
| **Component Reuse** | 🎨 UI patterns from vendor/ (audit for secrets) |

---

**Approved By**: Architecture Team  
**Effective Date**: 2026-05-20  
**Next Review**: 2026-08-20
