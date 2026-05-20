# APIS Authention Upstream Review

**Upstream Repository**: https://github.com/umnarjchittong/apis-authention  
**Clone Path**: `/mnt/f/projectAi/apimju/vendor/apis-authention`  
**Git Commit Hash**: `47596363a4f57fb375dcbd3466a3af2cd591112e`  
**Review Date**: 2026-05-20  
**Status**: 🚨 **CONDITIONAL** — Reference only; security remediation required before any code reuse

---

## Executive Summary

The upstream `apis-authention` repository is a **Vite-based React 19 SPA** built by Maejo University (MJU) for managing API authentication and tokens. The project demonstrates solid **component architecture** and **UI/UX patterns**, but has **critical security vulnerabilities** that make it unsuitable for direct production deployment without significant remediation.

**Key Issues**:
- ⚠️ **CRITICAL**: Hardcoded API credentials and tokens in `.env.development` committed to version control
- ⚠️ **CRITICAL**: `.gitignore` does not include `.env*` patterns — secrets exposed in public repo
- ⚠️ **HIGH**: Bearer tokens hardcoded in example code and service implementations
- ✅ **GOOD**: Clean component structure; well-separated concerns (services, providers, components)
- ✅ **GOOD**: Modern React 19 with Tailwind CSS 4 for responsive UI
- ✅ **GOOD**: MJU SSO integration patterns (reusable for our portal)

---

## 1. Repository Structure

### Root Level
```
/vendor/apis-authention/
├── .env.development           ⚠️ SECRETS EXPOSED
├── .git/
├── .gitignore                 ⚠️ INCOMPLETE (no .env patterns)
├── README.md
├── bun.lock                   (Bun package manager lock)
├── check-version.js
├── eslint.config.js
├── index.html
├── package.json
├── public/
└── src/
    ├── App.jsx                (Main app routing)
    ├── main.jsx               (Entry point)
    ├── assets/
    ├── components/
    │   ├── forms/             (Form components)
    │   ├── layouts/           (Layout wrappers)
    │   └── [UI components]
    ├── errors/                (Error pages: Error404, etc.)
    ├── examples/              (Example/demo code with secrets)
    ├── providers/             (Context: AppContext, AuthContext)
    └── services/              (Business logic: mjuSso.jsx)
```

### Key Directories
- **`src/services/`**: SSO integration (`mjuSso.jsx` — 686 lines)
- **`src/providers/`**: React Context for app state and auth
- **`src/components/`**: 17+ UI components (forms, layouts, modals, loaders)
- **`src/examples/`**: Reference implementations (⚠️ contains hardcoded tokens)

---

## 2. Technology Stack

### Core Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| React | 19.2.6 | UI framework |
| React Router | 7.15.0 | Client-side routing |
| React Router DOM | 7.15.1 | DOM routing utilities |
| Tailwind CSS | 4.2.4 | Utility-first CSS framework |
| Tailwind CSS Vite | 4.2.4 | Vite plugin for Tailwind |
| Axios | 1.16.1 | HTTP client |
| Lucide React | 1.16.0 | Icon library |
| Motion | 12.39.0 | Animation library |
| React Cookie | 8.1.2 | Cookie management |
| SweetAlert2 | 11.26.24 | Styled alert dialogs |
| React Loader Spinner | 8.0.2 | Loading indicator |
| DayJS | 1.11.20 | Date/time utility |

### Build & Dev Tools
- **Vite** 8.0.12 — lightning-fast build tool
- **ESLint** 10.3.0 — code linting
- **Bun** — JavaScript runtime (faster npm alternative)

### Notable: SSL/HTTPS in Dev
- `@vitejs/plugin-basic-ssl` enabled for HTTPS during development on port 3030

---

## 3. Security Risks & Findings

### 🚨 CRITICAL RISKS

#### A. Hardcoded Credentials in Version Control

**Location**: `.env.development`

```env
VITE_APP_MJU_SSO_CLIENT_ID = 5b95fbbe0fba4b5bb54f90cc5e716e9a
VITE_API_KEY = APIsAuthention16654b289a06d1dad845111cd671ce
```

**Risk Level**: 🔴 **CRITICAL**
- **Impact**: Any person with repository access can obtain API credentials
- **Exposed Identifiers**:
  - `VITE_APP_MJU_SSO_CLIENT_ID`: 5b95fbbe0fba4b5bb54f90cc5e716e9a
  - `VITE_API_KEY`: APIsAuthention16654b289a06d1dad845111cd671ce
- **MJU SSO Client IDs** in comments show multiple environments (localhost, member.maejo.link, mobile.maejo.link)
- **Recommendation**: Assume these credentials are compromised; rotate immediately if still in use

#### B. Missing `.env` Patterns in `.gitignore`

**Location**: `.gitignore`

**Current Patterns** (incomplete):
```gitignore
logs
node_modules
dist
.vscode
.idea
```

**Missing Patterns**:
```gitignore
.env
.env.local
.env.*.local
.env.development
.env.production
```

**Risk Level**: 🔴 **CRITICAL**
- **Impact**: `.env*` files committed to git history; credentials permanent record
- **Recommendation**: Add `.env*` patterns to `.gitignore` immediately for any future commits

#### C. Bearer Token Hardcoded in Service Code

**Location**: `src/services/mjuSso.jsx`

**Example**:
```javascript
axios.create({
  baseURL: 'https://api.maejo.link/auth/',
  headers: {
    Authorization: 'Bearer 0dd39219240c3b0db76989fdd4f0a242b2ca2fb0'
  }
})
```

**Risk Level**: 🔴 **CRITICAL**
- **Impact**: Token exposed in client-side code; visible in browser network tabs and source code
- **Additional Endpoints Found**:
  - `https://api.maejo.link/auth/`
  - `https://api.maejo.link/report/`
  - `https://api.maejo.link/user/`

#### D. Example Code with Secrets

**Location**: `src/examples/mjuSso.jsx`

**Risk Level**: 🔴 **CRITICAL**
- **Impact**: Credentials mixed with example code; developers may copy/paste into production
- **Recommendation**: Strip all secrets from examples; use environment variable placeholders only

---

### ⚠️ HIGH RISKS

#### E. Client-Side API Key Usage

- API credentials used directly in React component code
- No server-side adapter pattern (unlike apimju design)
- CORS and CSRF protection likely insufficient

#### F. Exposed API Endpoints

**Affected Endpoints**:
- `https://api.maejo.link/auth/` — authentication
- `https://api.maejo.link/report/` — reporting
- `https://api.maejo.link/user/` — user management

All vulnerable to token replay attacks if tokens leak.

---

### ✅ POSITIVE FINDINGS

1. **No SQL Injection Risks**: React SPA, not a backend; data handling via axios
2. **No Direct File Upload Vulnerabilities**: Standard form submissions
3. **Dependency Versions**: Generally up-to-date (React 19, Vite 8)
4. **Component Isolation**: Good separation reduces blast radius of compromised components
5. **HTTPS in Dev**: Basic SSL enabled for development (prevents MITM)

---

## 4. Useful Components & Patterns to Reuse

### Highly Reusable

| Component | Path | Purpose | Reuse Score |
|-----------|------|---------|------------|
| **AppContext** | `src/providers/AppContext.jsx` | App-wide configuration (nav items, metadata) | ⭐⭐⭐⭐⭐ |
| **MJU SSO Integration** | `src/services/mjuSso.jsx` | SSO flow and member info fetching | ⭐⭐⭐⭐ |
| **AuthContext** | `src/providers/AuthContext.jsx` | Auth state provider (minimal, expandable) | ⭐⭐⭐ |
| **LoadingSpinner** | `src/components/LoadingSpinner.jsx` | Reusable loader UI | ⭐⭐⭐⭐ |
| **SuccessModal** | `src/components/SuccessModal.jsx` | Confirmation/success dialogs | ⭐⭐⭐⭐ |
| **Header & Sidebar** | `src/components/layouts/` | Navigation layout patterns | ⭐⭐⭐ |
| **Form Components** | `src/components/forms/` | RegistrationForm, form patterns | ⭐⭐⭐ |

### Pattern: MJU SSO Integration

**What to Learn** (with security fixes):
```javascript
// PATTERN (SECURE VERSION):
const getMemberInfo = async (citizenIdOrToken) => {
  // Credentials fetched from secure backend endpoint, NOT hardcoded
  const response = await axios.post('/api/sso/member-info', {
    citizenId: citizenIdOrToken
  });
  return response.data;
};
```

**Key Insight**: The upstream repo attempts SSO integration via direct client calls. **Our apimju design is better**: server-side adapter (lib/mju-api.ts) handles credentials securely.

### Pattern: Context Providers for Navigation

**Reusable Pattern** (clean implementation):
```javascript
// AppContext provides navigation items, config
const AppContext = createContext({
  version, lastUpdate, appTitle, navItems
});
```

This pattern fits well with apimju's modular design.

---

## 5. Files to Avoid Copying

### 🚫 DO NOT COPY

| File | Reason |
|------|--------|
| `.env.development` | Hardcoded secrets; expired/compromised credentials |
| `src/examples/mjuSso.jsx` | Contains Bearer token in example code |
| `src/services/mjuSso.jsx` (as-is) | Client-side token handling; security anti-pattern |
| `.gitignore` | Missing `.env*` patterns; incorrect for secure projects |
| `bun.lock` | Project uses Bun; apimju uses npm/yarn |

### ⚠️ COPY WITH CAUTION (Security Remediation Required)

| File | Required Changes |
|------|-----------------|
| `vite.config.js` | ✅ Safe to adapt; update `base` path, remove unused plugins |
| `package.json` dependencies | ✅ Safe to cherry-pick (React, Tailwind, Lucide, etc.) |
| `src/components/` | ✅ Safe; remove any hardcoded URLs/tokens |
| `src/providers/` | ✅ Safe; adapt AppContext and AuthContext for apimju needs |

---

## 6. Recommended Integration Plan

### Phase 1: Reference-Only (CURRENT)
- ✅ Clone into `vendor/apis-authention/` for reference
- ✅ Study component patterns (AppContext, form structure, Tailwind usage)
- ✅ Document SSO integration flow (for apimju adaptation)
- ✅ **DO NOT install or run** — avoid exposing secrets to local environment

### Phase 2: Selective Component Adaptation (IF APPROVED)
If decision is made to reuse UI patterns:

1. **Audit** each component for hardcoded secrets/tokens
2. **Refactor** to accept credentials via props or context (from secure backend)
3. **Test** with mock data before integrating
4. **Example**: Adapt `SuccessModal.jsx` as-is (no security dependencies)

### Phase 3: SSO Integration (IF NEEDED)
Adapt SSO pattern for apimju:

```javascript
// SECURE VERSION (server-side adapter pattern):
// apimju/app/api/mju/sso/callback/route.ts
export async function POST(req) {
  const { token } = await req.json();
  
  // Fetch member info via secure server-side adapter
  const memberInfo = await mjuFetch('/auth/member-info', {
    method: 'POST',
    body: JSON.stringify({ token })
  });
  
  // Store session securely, never expose token to client
  return Response.json(memberInfo);
}
```

### Phase 4: Documentation
- Extract SSO integration patterns into apimju docs
- Create component reuse guidelines
- Document what NOT to copy and why

---

## 7. Dependency Compatibility with apimju

### Already in apimju (Core Deps)
- React (implicit in Next.js)
- React Router (not used; Next.js routing instead)
- TailwindCSS ✅ Compatible

### Safe to Add to apimju
- `lucide-react` — icon library (no conflicts)
- `dayjs` — lightweight date library (no conflicts)
- `sweetalert2` — dialog library (no conflicts)
- `axios` — HTTP client (compatible; consider using built-in fetch instead)

### NOT Recommended for apimju
- `bun.lock` — apimju uses npm/yarn
- `react-click-away-listener` — Next.js has built-in solutions
- `react-cookie` — Next.js has better session management via httpOnly cookies
- `motion` — Framer Motion is more standard for Next.js

---

## 8. Final Assessment

### GO/NO-GO Decision: 🟡 **CONDITIONAL GO**

| Criterion | Status | Notes |
|-----------|--------|-------|
| **Code Quality** | ✅ GOOD | Clean component structure; well organized |
| **Architecture** | ⚠️ RISKY | Client-side token handling; violates security best practices |
| **Dependencies** | ✅ COMPATIBLE | Modern stack; compatible with apimju |
| **Security** | 🚫 FAIL | Critical secrets exposed; unsuitable as production reference |
| **Reusability** | ✅ HIGH | UI patterns, context providers, form structure all valuable |
| **Production Readiness** | 🚫 NOT READY | Requires major security remediation |

### Recommendation

**USE AS REFERENCE ONLY**:
- ✅ Copy component patterns and UI layouts (after audit)
- ✅ Reference SSO integration flow (implement securely in apimju)
- ✅ Learn from Tailwind/React patterns
- 🚫 **DO NOT** copy service implementations directly
- 🚫 **DO NOT** expose any of upstream credentials
- 🚫 **DO NOT** use upstream as production template

### Action Items

1. ✅ **DONE**: Vendor repo cloned to `/mnt/f/projectAi/apimju/vendor/apis-authention/`
2. ⏳ **TODO**: If upstream credentials still active, notify MJU security team for rotation
3. ⏳ **TODO**: Extract UI component patterns into apimju design system
4. ⏳ **TODO**: Adapt SSO integration via apimju's secure server-side adapter (lib/mju-api.ts)
5. ⏳ **TODO**: Document "Security Lessons Learned" for team

---

## Appendix: File Inventory

### Configuration Files
- `vite.config.js` — Build configuration
- `eslint.config.js` — Linting rules
- `package.json` — Dependencies (v0.0.0)
- `.env.development` — ⚠️ SECRETS
- `.gitignore` — ⚠️ INCOMPLETE
- `bun.lock` — Package lock (Bun)
- `index.html` — Entry HTML
- `check-version.js` — Version check script

### Source Files (17 components + services)
- **Providers**: AppContext, AuthContext
- **Services**: mjuSso (686 lines, SSO integration)
- **Components**: Header, Sidebar, LoadingSpinner, SuccessModal, RegistrationForm, ApiReference, Documentation, SecurityLogs, Support, Error404, etc.
- **Forms**: Input validation patterns
- **Layouts**: Navigation structure

### Metrics
- **Total Size**: ~88.81 KiB (git objects)
- **Language**: JavaScript/JSX (React)
- **Lines of Code**: ~2,500+ (estimated across 17 files)
- **Complexity**: Low to Medium (functional components, hooks, context)

---

**Report Prepared By**: Upstream Repository Analysis  
**Report Date**: 2026-05-20  
**Repository Clone Time**: Successful  
**Status**: ✅ Available for reference in `/mnt/f/projectAi/apimju/vendor/apis-authention/`
