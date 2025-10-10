# /help - Quick Reference Guide

## Available Commands

### Planning & Strategy
- `/plan [topic]` - Create detailed migration plans
- `/research [topic]` - Deep dive into specific topics
- `/status` - Get current project status

### Development
- `/implement [task]` - Execute planned implementations
- `/validate [target]` - Review code quality and security
- `/test [contract]` - Create and run tests

### Quick Actions
- `/deploy [contract]` - Deploy to Somnia testnet
- `/migrate [contract]` - Migrate specific contract
- `/fix [issue]` - Fix a specific bug

---

## Common Workflows

### Starting a New Feature
```
1. /plan [feature]          # Create plan
2. /validate plan           # Review plan
3. /implement [feature]     # Execute
4. /validate [files]        # Review code
5. /test [feature]          # Test it
6. /deploy [if ready]       # Deploy
```

### Fixing a Bug
```
1. Describe the bug
2. /implement fix [bug]     # Fix it
3. /validate fix            # Review
4. /test                    # Verify
```

### Migration Workflow
```
1. /research [topic]        # Understand Somnia
2. /plan migrate [contract] # Plan migration
3. /implement migrate       # Execute
4. /validate migration      # Review
5. /test                    # Test
6. /deploy                  # Deploy to testnet
```

---

## Agent Roles

### Planning Agent
- Strategic thinking
- Risk assessment
- Task breakdown
- Timeline planning

### Validation Agent
- Code review
- Security audit
- Quality assurance
- Migration verification

### Implementation Agent
- Code execution
- Bug fixing
- Test writing
- Deployment

---

## Project Context

**Current Project**: RANN → Somnia Migration
**Hackathon**: Somnia AI Hackathon
**Track**: Gaming Agents
**Deadline**: October 28, 2025
**Prize**: $2,500 (1st), $1,500 (2nd), $1,000 (3rd)

**Key Contracts**:
- RannToken.sol (ERC-20)
- YodhaNFT.sol (ERC-721)
- Kurukshetra.sol (Battle arena)
- Bazaar.sol (Marketplace)
- Gurukul.sol (Training)

**Key Features**:
- AI-powered autonomous battles
- 5 combat moves
- Dynamic NFT traits
- Cross-chain AI integration

---

## Quick Tips

💡 **Always start with /plan** for new features
🔍 **Use /validate** before deploying
📝 **Document Somnia-specific changes**
🧪 **Test everything**
⏰ **Check /status** regularly

---

## Need More Help?

- Read `.claude/claude_rules` for full guidelines
- Check `.claude/agents/` for agent details
- Review `README.md` for project overview
- Consult Somnia docs: https://docs.somnia.network
- Join Telegram: https://t.me/+XHq0F0JXMyhmMzM0

---

**Ready to build? Let's go!** 🚀
