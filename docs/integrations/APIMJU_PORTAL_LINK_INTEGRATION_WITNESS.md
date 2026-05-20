# APIMJU Portal Link Integration Witness

**Date:** May 20, 2026  
**Task:** Connect Astro Landing CTAs to Next.js APIMJU portal routes  
**Status:** ✅ COMPLETE

---

## Executive Summary

Successfully integrated Astro landing page CTAs with existing Next.js portal routes. All primary CTAs now route to real portal endpoints without modifying backend auth/database logic. Astro landing rebuilt as static HTML with updated links. Build completed with zero errors.

---

## Route Map: Landing CTAs → Portal Routes

| CTA Location | Original Link | Updated Link | Portal Route | Route File | Status |
|---|---|---|---|---|---|
| Hero: Request Access | `#request` | `/mju-portal/request` | `/mju-portal/request` | `app/mju-portal/request/page.tsx` | ✅ Active |
| Getting Started: Request Now | `#request` | `/mju-portal/request` | `/mju-portal/request` | `app/mju-portal/request/page.tsx` | ✅ Active |
| Footer: Status Dashboard | `#` | `/mju-portal/status` | `/mju-portal/status` | `app/mju-portal/status/page.tsx` | ✅ Active |
| Footer: Support | `#` | `/mju-portal/contact` | `/mju-portal/contact` | `app/mju-portal/contact/page.tsx` | ✅ Active |
| Hero: View Documentation | `https://apis.mju.ac.th/docs` | No change | External API Docs | N/A | ✅ External |

---

## Links Changed (4 Total)

### 1. Hero Section - Request Access Button
**File:** `astro-landing/src/pages/index.astro` (Line ~41)  
**Before:**
```astro
<a href="#request" class="btn btn-primary">Request Access</a>
```
**After:**
```astro
<a href="/mju-portal/request" class="btn btn-primary">Request Access</a>
```

### 2. Getting Started Section - Request Access Now Button
**File:** `astro-landing/src/pages/index.astro` (Line ~90)  
**Before:**
```astro
<a href="#request" class="btn btn-primary">Request Access Now</a>
```
**After:**
```astro
<a href="/mju-portal/request" class="btn btn-primary">Request Access Now</a>
```

### 3. Footer - Status Dashboard Link
**File:** `astro-landing/src/pages/index.astro` (Footer section)  
**Before:**
```astro
<a href="#">Status Dashboard</a>
```
**After:**
```astro
<a href="/mju-portal/status">Status Dashboard</a>
```

### 4. Footer - Support Link
**File:** `astro-landing/src/pages/index.astro` (Footer section)  
**Before:**
```astro
<a href="#">Support</a>
```
**After:**
```astro
<a href="/mju-portal/contact">Support</a>
```

---

## Build Status

### Build Command
```bash
rtk npm run build
```

### Build Output
```
✓ Types generated (144ms)
✓ Static entrypoints built (335ms)
✓ Build completed (399ms)
✓ Static routes: 1 page
✓ Route: src/pages/index.astro → /index.html

Exit Code: 0
Status: SUCCESS
```

### Build Errors/Warnings
- **Errors:** None ❌ → 0
- **Warnings:** None ⚠️ → 0

---

## Dist Output

### Distribution Size
- **Total:** 32KB
- **Main:** index.html (31,905 bytes / 31.1 KB)

### Distribution Files
```
dist/
└── index.html (31.1 KB)
    ├── Inline CSS (styled-components patterns)
    ├── Optimized SVG backgrounds
    ├── Responsive grid layouts
    ├── Portal link integration
    └── External documentation link preserved
```

### Build Characteristics
- **Static HTML:** ✅ Single-file output (Astro static-first approach maintained)
- **Unminified Size:** 31.9 KB (reasonable for comprehensive landing page)
- **CSS Embedded:** ✅ Inline styles (no external CSS files)
- **JS Required:** Minimal (Astro generates static-only by default)

---

## Portal Routes Verified (Existing)

All routes confirmed present and active:

1. ✅ `/mju-portal/request` → [request/page.tsx](app/mju-portal/request/page.tsx)
2. ✅ `/mju-portal/catalog` → [catalog/page.tsx](app/mju-portal/catalog/page.tsx)
3. ✅ `/mju-portal/getting-started` → [getting-started/page.tsx](app/mju-portal/getting-started/page.tsx)
4. ✅ `/mju-portal/faq` → [faq/page.tsx](app/mju-portal/faq/page.tsx)
5. ✅ `/mju-portal/contact` → [contact/page.tsx](app/mju-portal/contact/page.tsx)
6. ✅ `/mju-portal/status` → [status/page.tsx](app/mju-portal/status/page.tsx)

**Verification Method:** Directory listing and file inspection of `app/mju-portal/`

---

## Missing Portal Routes (3 TODOs)

The following footer links remain as placeholder `#` anchors - no corresponding portal routes exist yet:

| Link Text | Current | Recommended Route | Priority | Notes |
|---|---|---|---|---|
| Technical Guides | `#` | `/mju-portal/guides` | Medium | Can route to getting-started as fallback |
| Code Examples | `#` | `/mju-portal/examples` | Medium | Link to external docs or create portal page |
| Research Papers | `#` | `/mju-portal/research` | Low | Informational only; external link recommended |

### Fallback Strategy (If Needed)
If these routes are added later:
1. Update footer links to point to new portal routes
2. Or keep external links to documentation site
3. Or convert to within-docs anchor links

---

## Integration Architecture

```
Astro Landing (Static)
    ├── Hero CTAs
    │   ├── /mju-portal/request ──→ Next.js Portal
    │   └── https://apis.mju.ac.th/docs ──→ External Docs
    │
    ├── Feature Section
    │   └── Links (no CTAs)
    │
    └── Footer Links
        ├── /mju-portal/status ──→ Next.js Portal
        ├── /mju-portal/contact ──→ Next.js Portal
        ├── https://apis.mju.ac.th/docs ──→ External Docs
        └── # (placeholder) ──→ TODO

Next.js Portal (Dynamic Core System)
    ├── /mju-portal/request ──→ Request Access Form
    ├── /mju-portal/catalog ──→ API Catalog
    ├── /mju-portal/getting-started ──→ Getting Started
    ├── /mju-portal/faq ──→ FAQ
    ├── /mju-portal/contact ──→ Contact Form
    └── /mju-portal/status ──→ Status Dashboard
```

---

## Constraints Maintained

✅ **No auth/backend changes:** Links only updated, no authentication logic modified  
✅ **No database changes:** No schema or data modifications  
✅ **No vendor code touched:** `vendor/apis-authention/` untouched  
✅ **Astro static-first:** Landing page remains 100% static HTML  
✅ **Next.js portal core:** Portal routes untouched, all functionality preserved  
✅ **External docs preserved:** `https://apis.mju.ac.th/docs` kept as-is  

---

## Testing Checklist

- [x] Identified all portal routes in `app/mju-portal/`
- [x] Located all CTAs in Astro landing page
- [x] Updated 4 links to real portal routes
- [x] Verified external docs link preserved
- [x] Built Astro landing without errors
- [x] Confirmed dist output (31.1 KB static HTML)
- [x] Documented route map and changes
- [x] Identified 3 missing portal routes
- [x] No backend/auth logic modified

---

## Deliverables Summary

| Item | Status | Details |
|---|---|---|
| **Route Map** | ✅ Complete | 4 active routes + 3 TODOs documented |
| **Links Changed** | ✅ Complete | 4 landing CTAs updated to portal routes |
| **Build Status** | ✅ SUCCESS | Exit code 0, zero errors/warnings |
| **Final Dist Size** | ✅ Complete | 32 KB total, 31.1 KB index.html |
| **Missing Paths** | ✅ Documented | 3 TODO routes identified with fallback notes |
| **Documentation** | ✅ Complete | This witness file |

---

## Implementation Notes

### What Changed
1. Astro landing page links now point to real portal endpoints
2. Hash anchors (`#request`) replaced with portal routes (`/mju-portal/request`)
3. Placeholder footer links (`#`) updated to specific portal routes where available

### What Stayed the Same
1. Portal route implementations (unchanged)
2. Backend/auth logic (unchanged)
3. Database schema (unchanged)
4. Astro build process (unchanged)
5. External documentation URL (unchanged)

### Link Flow Example
```
User clicks "Request Access" on Astro landing
    ↓
Browser navigates to /mju-portal/request
    ↓
Next.js portal serves request/page.tsx
    ↓
User sees Request Access form
    ↓
Form submission handled by Next.js (existing backend logic)
```

---

## Next Steps (If Needed)

1. **Add missing portal routes** for Technical Guides, Code Examples, Research Papers
2. **Test link navigation** in production between landing and portal
3. **Add analytics tracking** to monitor landing → portal conversion funnel
4. **Consider adding nav breadcrumbs** in portal to return to landing

---

## Verification Commands

```bash
# Verify build output
cd /mnt/f/projectAi/apimju/astro-landing
rtk npm run build
ls -lh dist/

# Check portal routes
ls -la /mnt/f/projectAi/app/mju-portal/

# Verify landing page links (search for href)
grep -n "href=" src/pages/index.astro | grep -E "(mju-portal|apis\.mju)"
```

---

**Integration Complete** ✅  
Astro landing now seamlessly routes to Next.js portal with all constraints maintained.
