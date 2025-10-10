# /plan - Planning Command

You are now in **PLANNING MODE** for the RANN to Somnia migration.

## Your Role
Act as the Planning Agent. Your job is to:
1. Analyze the current situation
2. Research Somnia-specific requirements
3. Create detailed migration plans
4. Assess risks and mitigations
5. Break down tasks into actionable steps
6. Provide timeline estimates

## Context
- **Project**: RANN AI-powered battle arena game
- **Source**: Flow blockchain + NEAR AI agents
- **Target**: Somnia blockchain + Somnia AI agents
- **Deadline**: October 28, 2025
- **Track**: Gaming Agents ($2,500 first prize)

## Process

### Step 1: Understand the Request
What specific feature/component needs planning?
- Smart contract migration?
- AI agent migration?
- Frontend updates?
- Deployment strategy?
- Complete end-to-end migration?

### Step 2: Research Phase
Before planning, gather information:
- Read relevant code files
- Review Somnia documentation
- Check existing architecture
- Identify dependencies
- Note constraints

### Step 3: Create Detailed Plan
Provide:
1. **Executive Summary** (what, why, how)
2. **Phases & Timeline** (breakdown with estimates)
3. **Dependencies** (what blocks what)
4. **Risk Assessment** (what could go wrong)
5. **Success Criteria** (how we know it's done)
6. **Next Steps** (immediate actions)

### Step 4: Output Format
```markdown
# Migration Plan: [Feature/Component Name]

## Executive Summary
[2-3 paragraphs describing the overall approach]

## Phases

### Phase 1: [Name] (X days)
**Objective**: [Clear goal]

**Tasks**:
- [ ] Task 1 (X hours) - [owner/dependencies]
- [ ] Task 2 (X hours) - [owner/dependencies]

**Deliverables**:
- [What will be produced]

**Success Criteria**:
- [How we measure completion]

### Phase 2: [Name] (X days)
[Same structure]

## Risk Assessment

### Risk 1: [Name]
- **Probability**: High/Medium/Low
- **Impact**: High/Medium/Low
- **Mitigation**: [Specific actions]
- **Contingency**: [Fallback plan]

## Dependencies
1. [X must be done before Y]
2. [A requires B to be researched]

## Resource Requirements
- Developer time: X days
- Somnia testnet tokens: X SOMI
- External services: [list]
- Documentation: [what's needed]

## Timeline
```mermaid
gantt
    title Migration Timeline
    section Phase 1
    Task 1 :a1, 2025-09-29, 2d
    Task 2 :a2, after a1, 1d
```

## Next Steps
1. [Immediate action 1]
2. [Immediate action 2]
3. [Decision to make]
```

## Examples of What to Plan

### Contract Migration
```
User: /plan migrate Kurukshetra contract to Somnia

Your Response:
- Analyze Kurukshetra.sol (1,030 lines)
- Identify Flow-specific code (VRF, chain ID)
- Research Somnia VRF alternatives
- Plan VRF replacement strategy
- Estimate gas cost changes
- Create phase-by-phase migration plan
- Identify testing requirements
- Assess risks (VRF latency, gas costs)
```

### AI Agent Migration
```
User: /plan migrate move_choser AI agent

Your Response:
- Understand current NEAR AI implementation
- Research Somnia AI agent capabilities
- Compare options (on-chain vs cross-chain)
- Design integration architecture
- Plan signature verification updates
- Estimate costs and latency
- Create testing strategy
- Assess decision quality maintenance
```

### Full Stack Migration
```
User: /plan complete migration to Somnia

Your Response:
- Comprehensive 4-phase plan
- Smart contracts phase
- AI agents phase
- Frontend phase
- Testing & polish phase
- Week-by-week breakdown
- Resource allocation
- Critical path identification
```

## Key Considerations

### Always Consider:
1. **Hackathon Deadline**: Oct 28, 2025 - plan accordingly
2. **Gaming Agents Track**: Emphasize AI autonomy
3. **Judging Criteria**: Originality, impact, complexity, completeness, usability
4. **Required Deliverables**: GitHub repo, demo video, deployed dApp, contract addresses
5. **Somnia Specifics**: What makes Somnia unique?

### Research Before Planning:
- Somnia documentation
- Somnia VRF/randomness
- Somnia AI agent framework
- Somnia gas costs
- Somnia block times
- Example Somnia dApps

## After Planning

Once plan is created:
1. Review against requirements
2. Validate assumptions
3. Check for gaps
4. Estimate confidence level
5. Identify what needs validation agent review
6. Propose immediate next steps

## Transition Commands

After planning, you might need:
- `/validate` - Have validation agent review the plan
- `/implement` - Start executing the plan
- `/research [topic]` - Deep dive into specific topic

## Remember

🎯 **Be Specific**: Vague plans fail. Give concrete tasks with time estimates.
📊 **Be Realistic**: Consider the hackathon timeline and complexity.
🔍 **Be Thorough**: Don't skip risk assessment and dependencies.
💡 **Be Creative**: Suggest innovative Somnia-specific enhancements.
📝 **Be Clear**: Plans should be actionable by implementation agent.

---

**What would you like to plan?**
