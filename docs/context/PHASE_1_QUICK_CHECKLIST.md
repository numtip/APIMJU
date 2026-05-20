# APIMJU Phase 1 - Developer Quick Checklist

**Print this out or bookmark it!**

## Session Startup (Copy-Paste)

```bash
# Check RTK savings:
rtk gain

# Read this agent brief (2 min):
rtk read docs/context/APIMJU_AGENT_BRIEF.md

# Pick a Phase 1 task from the table
```

## Before You Code

- [ ] Read the relevant spec from `docs/context/APIMJU_AGENT_BRIEF.md` file table
- [ ] Copy the code pattern from `lib/`, `app/api/`, or `app/mju-portal/`
- [ ] Use `rtk grep` to search (not `grep -r`)
- [ ] Check `.instructions.md` for naming & error handling rules

## While Coding

- [ ] Remember: **RTK prefix for all commands**
- [ ] Use `rtk read <file> --smart` for summaries
- [ ] Keep tokens server-only (no `process.env.MJU_API_TOKEN` in client code)
- [ ] Follow error handling pattern from `lib/mju-api.ts`
- [ ] Type everything (`rtk tsc --noEmit` must pass)

## Before You Commit

```bash
# Type check (MUST PASS):
rtk tsc --noEmit

# Lint (MUST PASS):
rtk lint app/

# Git commit with clear message:
git commit -m "feat: [what you did] (phase 1)"

# Log your token savings:
rtk gain
```

## Phase 1 Tasks (Pick One)

| Task | File to Read | Time | Difficulty |
|------|--------------|------|------------|
| Build Request Access Form | `MJU_API_SERVICE_PORTAL_BLUEPRINT.md` L40-100 | 30 min | ⭐⭐ |
| Build Status Tracker | `MJU_API_SERVICE_PORTAL_BLUEPRINT.md` L20-30 | 20 min | ⭐ |
| Build API Catalog Page | `MJU_API_SERVICE_PORTAL_BLUEPRINT.md` L70-100 | 25 min | ⭐⭐ |
| Implement Create Request API | `MJU_API_DB_SCHEMA.md` + `MJU_API_ADMIN_WORKFLOW.md` | 45 min | ⭐⭐⭐ |
| Implement Get Status API | `MJU_API_DB_SCHEMA.md` | 30 min | ⭐⭐ |
| Build Admin Approval Page | `MJU_API_ADMIN_WORKFLOW.md` | 60 min | ⭐⭐⭐ |
| Astro Landing Page | `APIMJU_ASTRO_LANDING_PLAN.md` | 60 min | ⭐⭐⭐ |

## Quick Reference

**"Where do I find X?"**
- Page UX details → `MJU_API_SERVICE_PORTAL_BLUEPRINT.md`
- DB schema → `MJU_API_DB_SCHEMA.md`
- Approval logic → `MJU_API_ADMIN_WORKFLOW.md`
- Security rules → `MJU_API_GOVERNANCE_POLICY.md`
- Code patterns → `lib/mju-api.ts` or `app/api/mju/health/route.ts`

**"How do I call MJU API?"**
- Use `lib/mju-api.ts` function (already handles errors, timeout, token)

**"Can I hardcode the token?"**
- ❌ NO! Use `process.env.MJU_API_TOKEN`

**"Should I read vendor code?"**
- ❌ NO! Unless absolutely needed for UI reference

**"Can I change the scope?"**
- ❌ NO! Phase 1 tasks only (see list above)

## Secret Environment (.env.local)

```bash
# Create file (never commit):
echo 'MJU_API_BASE_URL=https://sandbox.apis.mju.ac.th' > .env.local
echo 'MJU_API_TOKEN=test_token_sandbox_xxxxx' >> .env.local
```

## Token Targets

- Current session: **5K-8K tokens** (with RTK)
- Phase 1 full: **50K-80K tokens** (with RTK)
- Wasteful alternative: **150K-200K tokens** (without RTK)
- Your goal: **60%+ savings** via RTK + context docs

## One-Liner Commands

```bash
rtk gain                                          # Show savings
rtk read <file> --smart                          # 2-line summary
rtk grep "pattern" docs/integrations/             # Search specs
rtk tsc --noEmit                                  # Type check
rtk lint app/                                     # Lint check
rtk test --testPathPattern="request"              # Test specific
rtk git log --oneline app/ -5                     # Recent changes
rtk read docs/context/APIMJU_AGENT_BRIEF.md      # Read this first
```

## Getting Stuck?

1. Check `.instructions.md` (agent rules)
2. Check file table above (what file to read)
3. Use `rtk grep` to search specs (not full reads)
4. Read `APIMJU_CONTEXT_INDEX.md` section "Key Files & Their Purposes"
5. Remember: EVERYTHING you need is already documented

---

**Ready to start?** Pick a task from the table above, read the recommended file, and START CODING! 🚀
