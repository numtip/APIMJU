# APIMJU Low-Token Workflow

**Audience:** Claude agents (primary), developers (secondary)
**Purpose:** Token-efficient development workflow using RTK, context docs, and focused reading
**Last Updated:** 2026-05-20

## Workflow Overview

This document defines how to work on APIMJU while minimizing token usage through:
1. **RTK wrappers** for all shell commands (saves 40-70% tokens per command)
2. **Context documents** instead of repeated file reads
3. **Selective deep-reads** of specs only when needed
4. **Cached project state** via witness docs

---

## Phase: Pre-Development Setup (CURRENT)

**Goal:** Enable all token-saving systems before feature development starts.

**Checklist:**
- [x] Verify RTK 0.37.2 is installed
- [x] Create project context index (`docs/context/APIMJU_CONTEXT_INDEX.md`)
- [x] Create agent brief (`docs/context/APIMJU_AGENT_BRIEF.md`)
- [x] Create this workflow guide (`docs/context/APIMJU_LOW_TOKEN_WORKFLOW.md`)
- [x] Document token-saving systems status
- [ ] (Optional) Create `.rtk/config.toml` for project-specific RTK rules
- [ ] (Optional) Update `.gitignore` for local context caches
- [ ] (Optional) Create `.instructions.md` for agent rule enforcement

**Status:** ✅ Complete. Ready for Phase 1 development.

---

## Phase 1: Core Development Workflow

**Duration:** 1-2 weeks
**Tokens Used:** ~50K-80K with RTK; ~150K-200K without
**Key Focus:** Replace mock pages, build API routes, add database

### Agent Entry Point

Every agent session should start here:

```
1. Read: docs/context/APIMJU_AGENT_BRIEF.md (2 min)
2. Choose task from "Phase 1 Work" table in brief
3. Follow "How to Use Context Efficiently" section
4. Use RTK commands from "RTK Command Patterns" below
5. NEVER read full docs unless specific question requires
```

### RTK Command Patterns

#### File Reading (Always Use RTK)

```bash
# Token-saving read (shows summary + key lines):
rtk read docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md --smart

# Token-saving read with grep:
rtk grep "RequestStatus" docs/integrations/

# Count lines before reading:
rtk wc docs/integrations/MJU_API_DB_SCHEMA.md

# Read specific function from code:
rtk grep "function mjuFetch" lib/

# Read with context (shows surrounding lines):
rtk read app/api/mju/health/route.ts
```

#### Dependencies & Structure

```bash
# Project dependencies (compact):
rtk deps

# Recent git changes (compact):
rtk git log --oneline app/ -5

# File tree (compact):
rtk ls -la app/mju-portal/

# Search for undefined patterns:
rtk grep "TODO\|FIXME\|XXX" .
```

#### TypeScript & Linting

```bash
# Type checking (compact):
rtk tsc --noEmit

# ESLint (compact):
rtk lint app/

# Format check:
rtk format app/
```

#### Token Savings Report

```bash
# See cumulative savings:
rtk gain

# Reset tracking:
rtk gain --reset
```

### Common Developer Workflows

#### Workflow: Build a New Portal Page

**Goal:** Implement the "API Catalog" page (currently mock)

**Step 1: Read the spec** (token-efficient)
```bash
# Read just the relevant UX wireframe:
rtk read docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md --smart
# Then ctrl+F or grep for "API Catalog" section
```

**Step 2: Copy template**
```bash
# Use existing page as template (already in Next.js format):
rtk read app/mju-portal/page.tsx
# Copy structure, adapt to catalog
```

**Step 3: Build component**
```bash
# Check for any hooks/patterns:
rtk grep "export default" app/mju-portal/
```

**Step 4: Type check**
```bash
# Verify no TS errors:
rtk tsc --noEmit
```

#### Workflow: Build an API Route

**Goal:** Implement `POST /api/mju/request` (create access request)

**Step 1: Review admin workflow**
```bash
# Read just the first 100 lines to understand flow:
rtk read docs/integrations/MJU_API_ADMIN_WORKFLOW.md
```

**Step 2: Review DB schema**
```bash
# Learn table structure:
rtk read docs/integrations/MJU_API_DB_SCHEMA.md
```

**Step 3: Copy server adapter pattern**
```bash
# Use lib/mju-api.ts as error-handling reference:
rtk read lib/mju-api.ts
```

**Step 4: Implement route**
```bash
# Create new route file:
touch app/api/mju/request/route.ts
```

**Step 5: Test types**
```bash
rtk tsc --noEmit
```

#### Workflow: Search for Patterns

**Goal:** Find all validation patterns used in existing code

```bash
# Search without reading full files:
rtk grep "validate\|Validate" app/
rtk grep "Error\|throw" lib/
```

---

## Context Hierarchy (Reading Strategy)

### Tier 1: Agent Brief (Start Here)

- **File:** `docs/context/APIMJU_AGENT_BRIEF.md`
- **Read Time:** 2-3 min
- **Contains:** Project overview, Phase 1 tasks, file navigation table
- **When to Use:** Every session start
- **Token Cost:** ~2K

### Tier 2: Context Index (For Navigation)

- **File:** `docs/context/APIMJU_CONTEXT_INDEX.md`
- **Read Time:** 3-5 min
- **Contains:** File directory tree, purpose of each file, token strategies
- **When to Use:** When unsure which spec to read
- **Token Cost:** ~3K

### Tier 3: Focused Spec Reads (Deep Dive)

- **Files:** `docs/integrations/*.md` (individual files)
- **Read Time:** 2-10 min each
- **Contains:** Detailed architecture, design, workflow
- **When to Use:** Only for the specific question at hand
- **Token Cost:** ~5K-15K per file
- **RTK Tip:** Use `rtk read <file> --smart` first for 2-line summary

### Tier 4: Code Reference (Template Copy)

- **Files:** `lib/mju-api.ts`, `app/api/mju/health/route.ts`, `app/mju-portal/page.tsx`
- **Read Time:** 1-3 min
- **Contains:** Implementation patterns, error handling, structure
- **When to Use:** Copying patterns for similar features
- **Token Cost:** ~2K-5K per file
- **RTK Tip:** Use `rtk grep "<function>"` to find specific patterns

### Tier 5: Vendor Reference (Sparingly)

- **Files:** `vendor/apis-authention/`, `docs/integrations/APIS_AUTHENTION_UPSTREAM_REVIEW.md`
- **Read Time:** 5-10 min
- **Contains:** UI component library, security review
- **When to Use:** ONLY if building custom UI from scratch
- **Token Cost:** ~10K-20K
- **RTK Tip:** AVOID unless explicitly needed; read review instead of code

---

## .gitignore Configuration

### Ensure These Entries (Add if Missing)

```gitignore
# Local environment
.env.local
.env.*.local

# RTK caches (if created):
.rtk/cache/
.rtk/*.log

# No secrets in any form:
*.key
*.pem
*.secret
```

### NEVER Add to .gitignore

- ❌ `docs/context/` (these are public references)
- ❌ `lib/mju-api.ts` (this is our adapter template)
- ❌ `app/api/` (even though it has token handling, pattern matters)

---

## Optional: Project-Level RTK Configuration

**File:** `.rtk/config.toml` (create if desired)

**Purpose:** Project-specific RTK rules and smart summaries

**Example:**

```toml
[project]
name = "apimju"
description = "Maejo University API Developer Platform"

[smart-summaries]
# Pre-built summaries to save reading time:
files = [
  "docs/integrations/MJU_API_PLATFORM_ARCHITECTURE.md",
  "docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md",
]

[ignore]
# Project-specific ignores for grep/ls:
dirs = ["vendor", "node_modules", ".git"]
files = ["*.lock"]

[commands]
# Shortcuts for common workflows:
[commands.review-schema]
description = "Show DB schema summary"
command = "rtk read docs/integrations/MJU_API_DB_SCHEMA.md --smart"

[commands.build-page]
description = "Template for new portal page"
command = "rtk read app/mju-portal/page.tsx"
```

**Usage:**

```bash
# Run custom command:
rtk init .rtk/config.toml  # Auto-detect and setup
```

---

## Optional: Agent Customization File

**File:** `.instructions.md` (for agent rules)

**Purpose:** Enforce token-saving patterns across agent invocations

**Example:**

```markdown
# APIMJU Agent Instructions

## Token-Saving Rules

1. **Always use RTK** for shell commands
   - ✅ `rtk read <file> --smart`
   - ✅ `rtk grep "pattern" <dir>`
   - ❌ `cat <large-file>`
   - ❌ `find . -type f | xargs grep`

2. **Read Context Tiers in Order**
   - Start: `docs/context/APIMJU_AGENT_BRIEF.md` (2 min)
   - Navigate: `docs/context/APIMJU_CONTEXT_INDEX.md` (3 min)
   - Deep Dive: Only specific spec from `docs/integrations/` (as needed)

3. **Never Read These Without Cause**
   - ❌ Full `vendor/apis-authention/` code
   - ❌ All `docs/integrations/*.md` files in one session
   - ❌ Any file > 100 lines without `rtk read --smart` first

4. **Secret Handling**
   - ❌ Never print `.env` files
   - ❌ Never commit `.env.local`
   - ✅ Reference `docs/integrations/MJU_API_GOVERNANCE_POLICY.md` for rules

5. **Phase 1 Focus**
   - See "Phase 1 Work" table in `docs/context/APIMJU_AGENT_BRIEF.md`
   - Do not start Phase 2+ tasks without approval

6. **Document Everything**
   - Create/update witness sections for changes
   - Use git commits with clear messages
   - Update `docs/context/` if project scope changes
```

---

## Common Token Pitfalls (Avoid These)

| ❌ DO NOT | ✅ DO INSTEAD | Token Savings |
|-----------|--------------|----------------|
| `cat docs/integrations/MJU_API_*.md` | `rtk read <file> --smart` | 70% |
| `grep -r "pattern" .` | `rtk grep "pattern" docs/` | 50% |
| Read all 18 spec docs | Use `APIMJU_CONTEXT_INDEX.md` to navigate | 60% |
| Reread same file twice | Bookmark/copy key sections | 50% |
| Full vendor code review | Read `APIS_AUTHENTION_UPSTREAM_REVIEW.md` summary | 80% |
| Running tests without filtering | `rtk test` (shows only failures) | 60% |
| Full `npm install` output | `rtk npm install` (shows only warnings/errors) | 70% |

---

## Recommended Session Flow

### Session Start (Every Agent Entry)

```
1. rtk gain                                  # Check prior savings
2. Read: APIMJU_AGENT_BRIEF.md (2 min)
3. Identify task from Phase 1 list
4. Jump to relevant "Common Developer Workflows" section
5. Execute workflow using RTK commands
6. rtk gain                                  # Log this session's savings
```

### Session End

```
1. Git commit with clear message
2. Update witness if scope changed
3. Run: rtk gain (log final savings)
4. Leave clear notes in task tracker
```

---

## Troubleshooting & Help

### "I need to understand X feature"

1. Check file table in `APIMJU_AGENT_BRIEF.md`
2. Use `rtk read <file> --smart` for summary
3. Only read full file if summary insufficient

### "RTK command not working"

```bash
# Check version:
rtk --version

# Get help:
rtk help <command>

# Test with simple command:
rtk ls docs/
```

### "I don't know what to work on"

→ See "Phase 1 Work" table in `APIMJU_AGENT_BRIEF.md`
→ Each task is self-contained and has a clear scope

### "Are we using MCP or external tools?"

→ **No.** This project relies on:
- RTK 0.37.2 (local CLI tool)
- Spec documentation (written context)
- Next.js + Node.js (no heavy frameworks)
→ No external MCP, no token-memory services

---

## Token Budget Summary

| Phase | Estimated Tokens | With RTK Optimization | Savings |
|-------|-------------------|----------------------|---------|
| Setup (this phase) | 10K-15K | 5K-8K | 45-50% |
| Phase 1 Dev (1-2 wks) | 150K-200K | 50K-80K | 60-65% |
| Phase 2 (not yet) | TBD | TBD | 60-70% |

**Key Drivers:**
- RTK saves 40-70% per command
- Context docs save ~80% vs. repeated file reads
- Smart summaries save ~70% per large file

---

## Next Action

👉 **Go to:** `docs/context/APIMJU_AGENT_BRIEF.md` → Pick a Phase 1 task → Execute using RTK commands from this guide.

**Questions?** All answers are in context docs. Use `rtk grep` to find specific patterns.
