# RANN → Somnia Blockchain Migration Guide

> **Status**: 🚧 Migration in Progress
> **Target**: Somnia AI Hackathon (Sep 29 - Oct 28, 2025)
> **Track**: Gaming Agents
> **Goal**: Win $2,500 first prize + ecosystem support

---

## Table of Contents
1. [Overview](#overview)
2. [Migration Strategy](#migration-strategy)
3. [Key Changes](#key-changes)
4. [Step-by-Step Guide](#step-by-step-guide)
5. [Testing](#testing)
6. [Deployment](#deployment)
7. [Known Issues](#known-issues)

---

## Overview

### What We're Migrating
- **From**: Flow Blockchain + NEAR AI Agents
- **To**: Somnia Blockchain + Somnia AI Agents

### Why Somnia?
1. **On-Chain AI**: Native AI agent support
2. **Gaming Focus**: Optimized for gaming dApps
3. **Hackathon**: $20,000 prize pool
4. **Ecosystem Support**: Long-term development support

### Migration Scope
| Component | Complexity | Status | Owner |
|-----------|-----------|--------|-------|
| Smart Contracts | HIGH | 🚧 In Progress | - |
| AI Agents | HIGH | ❌ Not Started | - |
| Frontend | MEDIUM | ❌ Not Started | - |
| Testing | MEDIUM | ❌ Not Started | - |
| Documentation | LOW | ⏳ Partial | - |

---

## Migration Strategy

### Phase 1: Research & Setup (Week 1)
**Goal**: Understand Somnia and prepare environment

**Tasks**:
- [ ] Study Somnia documentation
- [ ] Research Somnia VRF solution
- [ ] Investigate Somnia AI framework
- [ ] Set up development environment
- [ ] Get testnet tokens
- [ ] Deploy test contract

**Deliverables**:
- Research notes on Somnia capabilities
- Working development environment
- Test deployment successful

---

### Phase 2: Smart Contract Migration (Week 2)
**Goal**: Migrate all 6 contracts to Somnia

**Migration Order** (by dependency):
1. ✅ **RannToken.sol** - No Flow-specific code
2. ⏳ **YodhaNFT.sol** - Update AI signature verification
3. ❌ **Bazaar.sol** - Simple marketplace, no VRF
4. ❌ **Gurukul.sol** - Uses VRF for question selection
5. ❌ **Kurukshetra.sol** - Complex, uses VRF heavily
6. ❌ **KurukshetraFactory.sol** - Depends on Kurukshetra

**Key Changes**:
```
Flow → Somnia Mapping:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Component           Flow                  Somnia
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Chain ID            545                   [TBD - Research]
RPC                 flow-testnet          somnia-testnet
VRF                 Cadence Arch          Somnia VRF
Block Time          ~1-2s                 [TBD - Research]
Gas Token           FLOW                  SOMI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Deliverables**:
- All contracts deployed to Somnia testnet
- Contract addresses documented
- Basic functionality verified

---

### Phase 3: AI Agent Migration (Week 3)
**Goal**: Migrate NEAR AI agents to Somnia

**Agents to Migrate**:
1. **move_choser** (CRITICAL) - Real-time battle decisions
2. **traits-generator** - NFT stat generation
3. **psychological-answer-analyzer** - Training analysis
4. **attributes-generator** - Personality creation

**Migration Options**:
- **Option A**: Keep NEAR AI with cross-chain calls (faster)
- **Option B**: Full Somnia on-chain AI (better for judging)
- **Option C**: Hybrid approach (recommended)

**Deliverables**:
- At minimum: move_choser on Somnia
- Cross-chain verification maintained
- Battle decision quality preserved

---

### Phase 4: Frontend Integration (Week 3-4)
**Goal**: Update frontend for Somnia network

**Changes Required**:
- [ ] Update wallet configuration
- [ ] Change RPC endpoints
- [ ] Update contract addresses
- [ ] Modify chain ID references
- [ ] Test all user flows

**Files to Update**:
```
frontend/src/
├── rainbowKitConfig.tsx    # Wallet config
├── constants.ts             # Contract addresses
├── config/chains.ts         # Chain config
└── app/api/                 # API routes
    ├── game-master/
    ├── near-ai/
    └── near-ai-moves/
```

**Deliverables**:
- Frontend connects to Somnia
- All features functional
- No console errors

---

### Phase 5: Testing & Polish (Week 4)
**Goal**: Production-ready dApp

**Testing Checklist**:
- [ ] Unit tests for all contracts
- [ ] Integration tests for battle flow
- [ ] End-to-end user flow tests
- [ ] Gas optimization
- [ ] Security review
- [ ] UI/UX polish

**Deliverables**:
- Comprehensive test suite
- Gas-optimized contracts
- Polished user interface
- Demo video (≤5 minutes)

---

## Key Changes

### 1. VRF Replacement

**Before (Flow)**:
```solidity
address private immutable i_cadenceArch;

function _revertibleRandom() private view returns (uint64) {
    (bool ok, bytes memory data) = i_cadenceArch.staticcall(
        abi.encodeWithSignature("revertibleRandom()")
    );
    require(ok, "Failed to fetch random number");
    return abi.decode(data, (uint64));
}
```

**After (Somnia)**:
```solidity
address private immutable i_somniaVRF;

/**
 * @custom:migration Replaced Flow Cadence Arch with Somnia VRF
 */
function _getSomniaRandomness() private view returns (uint64) {
    // TODO: Replace with actual Somnia VRF implementation
    // Research: https://docs.somnia.network/vrf
    (bool ok, bytes memory data) = i_somniaVRF.staticcall(
        abi.encodeWithSignature("requestRandomness()")
    );
    require(ok, "Failed to fetch random number from Somnia VRF");
    return abi.decode(data, (uint64));
}
```

### 2. Chain Configuration

**Before (Flow)**:
```typescript
export const flowTestnet = {
  id: 545,
  name: 'Flow Testnet',
  rpcUrls: {
    default: { http: ['https://testnet.evm.nodes.onflow.org'] },
  },
};
```

**After (Somnia)**:
```typescript
export const somniaTestnet = {
  id: 50311, // Update with actual chain ID
  name: 'Somnia Testnet',
  rpcUrls: {
    default: { http: [process.env.NEXT_PUBLIC_SOMNIA_RPC!] },
  },
  blockExplorers: {
    default: {
      name: 'Somnia Explorer',
      url: 'https://testnet-explorer.somnia.network'
    },
  },
};
```

### 3. Contract Addresses

**Before (Flow)**:
```typescript
export const CONTRACTS = {
  RANN_TOKEN: '0x7465365aEeE1bD38ce6d80EaeDc530fCDEF691dC',
  YODHA_NFT: '0x96A00495635e6d4691268d6f8EA9e673a513CAC7',
  // ...
};
```

**After (Somnia)**:
```typescript
export const CONTRACTS = {
  RANN_TOKEN: '0x...', // Deploy and update
  YODHA_NFT: '0x...', // Deploy and update
  // ...
};
```

---

## Step-by-Step Guide

### Prerequisites

```bash
# 1. Install Foundry (if not installed)
curl -L https://foundry.paradigm.xyz | bash
foundryup

# 2. Install Node.js dependencies
cd frontend
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with Somnia configuration
```

### Environment Variables

```bash
# .env.local (frontend)
NEXT_PUBLIC_SOMNIA_RPC=https://testnet-rpc.somnia.network
NEXT_PUBLIC_CHAIN_ID=50311
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id

# Somnia-specific
SOMNIA_PRIVATE_KEY=your_deployer_private_key
SOMNIA_VRF_ADDRESS=address_from_somnia_docs
SOMNIA_AI_SIGNER=your_ai_signer_address

# Existing
NEAR_AGENT_PRIVATE_KEY=your_near_key
PINATA_JWT=your_pinata_jwt
NEXT_PUBLIC_AUTH_KEY=your_auth_key
```

### Deployment Steps

```bash
# 1. Compile contracts
forge build

# 2. Run tests
forge test

# 3. Deploy to Somnia testnet
forge script script/DeploySomnia.s.sol:DeploySomnia \
  --rpc-url $SOMNIA_RPC \
  --broadcast \
  --verify \
  -vvvv

# 4. Update frontend with deployed addresses
# Edit frontend/src/constants.ts

# 5. Test frontend
cd frontend
npm run dev

# 6. Verify all functionality
# - Mint RANN tokens
# - Create Yodha NFT
# - Train in Gurukul
# - Battle in Kurukshetra
# - Trade in Bazaar
```

---

## Testing

### Unit Tests

```bash
# Run all tests
forge test

# Run with gas reporting
forge test --gas-report

# Run specific test
forge test --match-test testBattleFlow

# Run with verbosity
forge test -vvv
```

### Integration Tests

```bash
# Test full battle flow
forge test --match-contract IntegrationTest

# Test on Somnia fork
forge test --fork-url $SOMNIA_RPC
```

### Frontend Tests

```bash
cd frontend

# Run development server
npm run dev

# Manual testing checklist:
# [ ] Wallet connects to Somnia
# [ ] Can mint RANN tokens
# [ ] Can create Yodha NFT
# [ ] Can enter Gurukul
# [ ] Can battle in Kurukshetra
# [ ] Can trade in Bazaar
# [ ] All transactions confirm
# [ ] No console errors
```

---

## Deployment

### Testnet Deployment

1. **Get Test Tokens**
   - Join Telegram: https://t.me/+XHq0F0JXMyhmMzM0
   - Request test SOMI in AI hackathon channel
   - Verify tokens received

2. **Deploy Contracts**
   ```bash
   forge script script/DeploySomnia.s.sol:DeploySomnia \
     --rpc-url $SOMNIA_RPC \
     --broadcast
   ```

3. **Verify Contracts**
   ```bash
   # Verify on block explorer
   forge verify-contract \
     --chain-id 50311 \
     --compiler-version v0.8.24 \
     [CONTRACT_ADDRESS] \
     src/RannToken.sol:RannToken
   ```

4. **Test Deployment**
   - Interact with each contract
   - Verify all functions work
   - Check gas costs
   - Test error handling

### Contract Addresses (Somnia Testnet)

**Update after deployment:**

```
RannToken:             0x...
YodhaNFT:              0x...
Bazaar:                0x...
Gurukul:               0x...
KurukshetraFactory:    0x...

Deployed on: [Date]
Deployer: [Address]
```

---

## Known Issues

### High Priority
- [ ] **VRF Latency**: Somnia VRF speed unknown, may affect battle timing
- [ ] **Gas Costs**: finishGame() loop could exceed block gas limit with many bettors
- [ ] **AI Agent Cost**: On-chain AI cost model unclear

### Medium Priority
- [ ] **Wallet Support**: Need to verify Somnia wallet compatibility
- [ ] **Block Explorer**: Contract verification process may differ
- [ ] **Testnet Stability**: Testnet may have downtime

### Low Priority
- [ ] **Documentation**: Some Somnia features may not be documented
- [ ] **Examples**: Limited example projects for reference

---

## Migration Checklist

### Smart Contracts
- [ ] RannToken.sol migrated and deployed
- [ ] YodhaNFT.sol migrated and deployed
- [ ] Bazaar.sol migrated and deployed
- [ ] Gurukul.sol migrated and deployed
- [ ] Kurukshetra.sol migrated and deployed
- [ ] KurukshetraFactory.sol migrated and deployed
- [ ] All contracts verified on explorer

### AI Agents
- [ ] move_choser migrated to Somnia
- [ ] traits-generator migrated or kept on NEAR
- [ ] psychological-answer-analyzer migrated or kept on NEAR
- [ ] attributes-generator migrated or kept on NEAR
- [ ] Cross-chain verification working

### Frontend
- [ ] Network configuration updated
- [ ] Contract addresses updated
- [ ] Wallet connection working
- [ ] All pages functional
- [ ] No console errors
- [ ] Mobile responsive

### Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] End-to-end tests pass
- [ ] Gas costs acceptable
- [ ] Security review done

### Documentation
- [ ] README updated
- [ ] MIGRATION.md complete
- [ ] Contract comments updated
- [ ] API documentation updated
- [ ] Demo video created (≤5 min)

### Hackathon Requirements
- [ ] Public GitHub repository
- [ ] 2+ meaningful commits
- [ ] Open source license
- [ ] Working dApp deployed
- [ ] Contract addresses documented
- [ ] Demo video uploaded

---

## Resources

### Somnia Official
- **Documentation**: https://docs.somnia.network
- **Testnet Faucet**: https://testnet.somnia.network/
- **Telegram**: https://t.me/+XHq0F0JXMyhmMzM0
- **Twitter**: https://x.com/SomniaEco

### Development Tools
- **Foundry**: Smart contract development
- **Next.js**: Frontend framework
- **RainbowKit**: Wallet integration
- **Ethers.js**: Contract interactions

### Internal Documentation
- `.claude/claude_rules` - Development guidelines
- `.claude/agents/` - Agent specifications
- `.claude/commands/` - Slash commands
- `README.md` - Project overview

---

## Support

### Getting Help

1. **Telegram**: Join Somnia AI Hackathon channel
2. **Documentation**: Check official Somnia docs
3. **Community**: Ask in developer forums
4. **Team**: Reach out to Somnia team

### Reporting Issues

If you encounter issues during migration:
1. Document the issue clearly
2. Include error messages
3. Note steps to reproduce
4. Check if others have similar issues
5. Ask in Telegram channel

---

## Timeline

```
Week 1 (Sep 29 - Oct 5): Research & Setup
├─ Day 1-2: Somnia documentation study
├─ Day 3-4: VRF and AI research
└─ Day 5-7: Environment setup, test deployment

Week 2 (Oct 6 - Oct 12): Smart Contracts
├─ Day 1-2: RannToken, YodhaNFT
├─ Day 3-4: Bazaar, Gurukul
└─ Day 5-7: Kurukshetra, Factory

Week 3 (Oct 13 - Oct 19): AI & Frontend
├─ Day 1-3: AI agent migration
├─ Day 4-6: Frontend integration
└─ Day 7: End-to-end testing

Week 4 (Oct 20 - Oct 26): Polish & Submit
├─ Day 1-3: Testing and bug fixes
├─ Day 4-5: UI/UX polish
├─ Day 6: Documentation and demo video
└─ Day 7: Final review

Buffer (Oct 27-28): Last-minute fixes and submission
```

---

## Success Criteria

### Minimum Viable Product (MVP)
✅ Must have to submit:
- All contracts deployed and working
- Basic AI functionality (at least move_choser)
- Frontend connects and interacts
- Can complete one full battle
- Documentation and demo video

### Competitive Submission
🎯 Should have to win:
- All 4 AI agents working
- Full game loop functional
- Polished UI/UX
- Gas-optimized contracts
- Comprehensive tests
- Professional demo

### Winning Submission
🏆 Excellence in:
- Innovative Somnia-specific features
- Superior AI agent implementation
- Outstanding user experience
- Technical excellence
- Complete documentation
- Engaging demo video

---

**Last Updated**: [Date]
**Migration Lead**: [Your Name]
**Status**: 🚧 In Progress
