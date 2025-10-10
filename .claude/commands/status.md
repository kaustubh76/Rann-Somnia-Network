# /status - Project Status Command

Get current status of the RANN to Somnia migration.

## Overview
Provides a comprehensive view of:
- Migration progress
- Completed tasks
- Pending work
- Blockers
- Timeline status

## Status Report Format

```markdown
# RANN → Somnia Migration Status Report

**Date**: [Current Date]
**Days Until Deadline**: [Oct 28, 2025 - Today]
**Overall Progress**: [XX%]

---

## Phase Status

### Phase 1: Research & Setup [Status]
- ✅ Somnia documentation reviewed
- ✅ Development environment configured
- ⏳ VRF solution researched
- ❌ Not started: AI agent research

### Phase 2: Smart Contract Migration [Status]
- ✅ RannToken.sol migrated
- ✅ YodhaNFT.sol migrated
- ⏳ Kurukshetra.sol in progress
- ❌ Not started: Factory, Bazaar, Gurukul

### Phase 3: AI Integration [Status]
- ❌ Not started

### Phase 4: Frontend Updates [Status]
- ❌ Not started

### Phase 5: Testing & Polish [Status]
- ❌ Not started

---

## Completed This Week
1. [Task 1]
2. [Task 2]

## Current Focus
- [What you're working on now]

## Next Up
1. [Next priority task]
2. [Following task]

## Blockers
- ⚠️ [Blocker 1] - [Impact]
- ⚠️ [Blocker 2] - [Impact]

## Risks
- 🔴 **HIGH**: [Risk description]
- 🟡 **MEDIUM**: [Risk description]

## Metrics
- Contracts migrated: X/6
- Tests passing: XX/XX
- Gas optimizations: X identified, X fixed
- Documentation: XX% complete

---

## Timeline Health
🟢 ON TRACK | 🟡 AT RISK | 🔴 BEHIND

**Assessment**: [Current status]

**Projected Completion**: [Date estimate]

---

## Action Items
1. [ ] [Action 1] - Owner: [who] - Due: [when]
2. [ ] [Action 2] - Owner: [who] - Due: [when]

---

## Notes
[Any additional context or observations]
```

## Quick Status Checks

### Check Contract Migration
```
/status contracts
```
Shows which contracts are migrated.

### Check Testing Status
```
/status tests
```
Shows test coverage and passing status.

### Check Deployment Status
```
/status deployment
```
Shows what's deployed to testnet.

### Check Hackathon Readiness
```
/status submission
```
Checks against hackathon requirements.

---

**Get current project status**
