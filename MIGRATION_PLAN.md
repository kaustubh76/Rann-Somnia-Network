# 🎮 RANN → Somnia Migration Plan
## Comprehensive Implementation Strategy

**Created**: October 10, 2025
**Deadline**: October 28, 2025 (18 days remaining)
**Target**: Win $2,500 Gaming Agents Track
**Status**: 🚀 READY TO START

---

## Executive Summary

Based on comprehensive research, migrating RANN from Flow to Somnia is **HIGHLY FEASIBLE** with a **HYBRID APPROACH**:

### Key Strategy
1. ✅ **Smart Contracts**: Full migration with Chainlink VRF v2.5
2. ✅ **AI Agents**: Hybrid (critical on Somnia, secondary on NEAR)
3. ✅ **Frontend**: Standard network configuration update
4. ✅ **Performance**: Superior (1M TPS vs 10K TPS)

### Biggest Change
🔴 **VRF Pattern**: Synchronous → Asynchronous (callback-based)
- Flow: Direct randomness call
- Somnia: Request → Callback pattern
- Impact: Battle flow refactoring required

### Timeline Confidence
- **High Confidence**: Contracts (70% certain Week 2 completion)
- **Medium Confidence**: AI agents (60% certain Week 3 completion)
- **High Confidence**: Frontend & Testing (80% certain Week 4 completion)

---

## Phase 1: Setup & Simple Contracts
**Duration**: Days 1-5 (Oct 10-14)
**Goal**: Environment ready, 3 contracts deployed

### Day 1 (Today): Environment Setup

#### Morning (3 hours)
- [x] Research Somnia (COMPLETED - see SOMNIA_RESEARCH.md)
- [ ] Get testnet tokens
  ```bash
  # Join Telegram
  open https://t.me/+XHq0F0JXMyhmMzM0
  # Request STT in #ai-hackathon channel
  ```
- [ ] Configure environment variables
  ```bash
  # Create .env
  SOMNIA_RPC_URL=https://dream-rpc.somnia.network/
  SOMNIA_CHAIN_ID=50312
  SOMNIA_VRF_WRAPPER=0x763cC914d5CA79B04dC4787aC14CcAd780a16BD2
  PRIVATE_KEY=your_key_here
  ```

#### Afternoon (4 hours)
- [ ] Test deployment with simple contract
  ```bash
  forge create src/RannToken.sol:RannToken \
    --rpc-url $SOMNIA_RPC_URL \
    --private-key $PRIVATE_KEY \
    --verify
  ```
- [ ] Verify on block explorer
- [ ] Test basic interactions
- [ ] Document deployed address

#### Evening (2 hours)
- [ ] Update MIGRATION.md with findings
- [ ] Plan tomorrow's work
- [ ] Review Chainlink VRF documentation

**Deliverables**:
- ✅ Testnet tokens acquired
- ✅ RannToken deployed to Somnia
- ✅ Environment configured
- ✅ Deployment process validated

---

### Day 2-3: Easy Contract Migrations

#### RannToken.sol (2 hours)
**Complexity**: ⭐ EASY
**Changes**: None (pure ERC-20)

```solidity
// No changes needed!
// Already deployed on Day 1
// Just need to:
// 1. Verify contract on explorer
// 2. Test mint/burn functions
// 3. Update frontend constants
```

**Testing Checklist**:
- [ ] Mint RANN tokens (1:1 with STT)
- [ ] Transfer between accounts
- [ ] Burn tokens and receive STT
- [ ] Check balances
- [ ] Verify gas costs

---

#### YodhaNFT.sol (4 hours)
**Complexity**: ⭐⭐ MEDIUM
**Changes**: Minor (signature verification validation)

**What to Check**:
```solidity
// Line 280-284: ECDSA signature verification
// Should work identically on Somnia (same EVM)
// Just need to test thoroughly

function assignTraitsAndMoves(..., bytes memory _signedData) public {
    bytes32 dataHash = keccak256(abi.encodePacked(...));
    bytes32 ethSignedMessage = MessageHashUtils.toEthSignedMessageHash(dataHash);
    address recovered = ECDSA.recover(ethSignedMessage, _signedData);

    if (recovered != i_nearAiPublicKey) {
        revert YodhaNFT__InvalidSignature();
    }
    // Continue...
}
```

**Migration Steps**:
1. No code changes needed
2. Deploy to Somnia testnet
3. Test signature verification with backend
4. Verify AI agent integration still works
5. Test trait assignment
6. Test promotion/demotion
7. Update frontend address

**Testing Checklist**:
- [ ] Mint NFT with metadata
- [ ] Assign traits with AI signature
- [ ] Verify signature validation works
- [ ] Test promotion logic
- [ ] Test trait updates from Gurukul
- [ ] Check gas costs

---

#### Bazaar.sol (3 hours)
**Complexity**: ⭐ EASY
**Changes**: None (pure marketplace logic)

**Migration Steps**:
1. No code changes needed
2. Deploy with YodhaNFT and RannToken addresses
3. Test listing/buying/selling
4. Verify reentrancy protection works
5. Update frontend address

**Testing Checklist**:
- [ ] List Yodha NFT for sale
- [ ] Buy Yodha NFT with RANN
- [ ] Change price
- [ ] Retrieve from sale
- [ ] Test with multiple NFTs
- [ ] Verify lock mechanism works

---

### Day 4-5: VRF Prototyping

#### Learn Chainlink VRF v2.5 (6 hours)

**Study Materials**:
1. Somnia VRF docs: https://docs.somnia.network/developer/partners/verifiable-randomness-on-somnia-using-protofire-chainlink-vrf-v2.5
2. Chainlink docs: https://docs.chain.link/vrf/v2/getting-started
3. Example contracts on GitHub

**Create Prototype Contract** (4 hours):
```solidity
// VRFPrototype.sol - Test VRF integration

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {VRFV2PlusWrapperConsumerBase} from "@chainlink/contracts/src/v0.8/vrf/dev/VRFV2PlusWrapperConsumerBase.sol";

contract VRFPrototype is VRFV2PlusWrapperConsumerBase {
    uint32 constant CALLBACK_GAS_LIMIT = 2_100_000;
    uint16 constant REQUEST_CONFIRMATIONS = 3;
    uint32 constant NUM_WORDS = 1;

    mapping(uint256 => uint256) public s_requestIdToRandomNumber;
    mapping(uint256 => bool) public s_requestIdToFulfilled;

    event RandomnessRequested(uint256 indexed requestId, address requester);
    event RandomnessFulfilled(uint256 indexed requestId, uint256 randomNumber);

    constructor(address wrapperAddress)
        VRFV2PlusWrapperConsumerBase(wrapperAddress)
    {}

    function requestRandomNumber() external returns (uint256) {
        uint256 requestId = requestRandomnessPayInNative(
            CALLBACK_GAS_LIMIT,
            REQUEST_CONFIRMATIONS,
            NUM_WORDS,
            bytes("")
        );
        emit RandomnessRequested(requestId, msg.sender);
        return requestId;
    }

    function fulfillRandomWords(
        uint256 requestId,
        uint256[] memory randomWords
    ) internal override {
        s_requestIdToRandomNumber[requestId] = randomWords[0];
        s_requestIdToFulfilled[requestId] = true;
        emit RandomnessFulfilled(requestId, randomWords[0]);
    }

    function getRandomNumber(uint256 requestId) external view returns (uint256) {
        require(s_requestIdToFulfilled[requestId], "Not fulfilled yet");
        return s_requestIdToRandomNumber[requestId];
    }
}
```

**Test Plan**:
1. Deploy VRFPrototype to Somnia testnet
2. Request random number
3. Measure callback latency
4. Test multiple concurrent requests
5. Verify randomness quality
6. Document findings

**Key Metrics to Measure**:
- ⏱️ Latency: Time from request to callback
- 💰 Cost: STT cost per random number
- 🎲 Quality: Distribution of random numbers
- ⚡ Reliability: Success rate of requests

---

## Phase 2: VRF Integration (Complex Contracts)
**Duration**: Days 6-12 (Oct 15-21)
**Goal**: All contracts with VRF migrated

### Day 6-8: Gurukul.sol Migration

#### Current VRF Usage (Line 158-171)
```solidity
// enterGurukul() - Selects 5 random questions
for (uint8 i = 0; i < NUMBER_OF_QUESTIONS_PER_SESSION; i++) {
    uint256 randNumber = uint256(_revertibleRandom()) % s_numberOfQuestions;
    // Ensure uniqueness...
    alreadySelectedQuestions[i] = randNumber;
}
```

#### Migration Strategy: Two-Step Process

**BEFORE (Flow - Synchronous)**:
```solidity
function enterGurukul(uint256 _tokenId) public {
    // 1. Transfer NFT
    i_yodhaNFT.transferFrom(msg.sender, address(this), _tokenId);

    // 2. Get random questions IMMEDIATELY
    uint256[] memory questions = _selectRandomQuestions();
    s_tokenIdToQuestions[_tokenId] = questions;

    // 3. Emit event
    emit YodhaEnteredGurukul(msg.sender, _tokenId, questions);
}
```

**AFTER (Somnia - Asynchronous)**:
```solidity
// Step 1: Start entering Gurukul
function enterGurukul(uint256 _tokenId) public {
    // 1. Transfer NFT
    i_yodhaNFT.transferFrom(msg.sender, address(this), _tokenId);
    s_tokenIdToOwner[_tokenId] = msg.sender;

    // 2. Request randomness
    uint256 requestId = requestRandomnessPayInNative(
        CALLBACK_GAS_LIMIT,
        REQUEST_CONFIRMATIONS,
        5, // NUM_WORDS = 5 random numbers for 5 questions
        bytes("")
    );

    // 3. Map request to token
    s_requestIdToTokenId[requestId] = _tokenId;

    emit GurukulEntryStarted(_tokenId, requestId, msg.sender);
}

// Step 2: Callback assigns questions (called by Chainlink)
function fulfillRandomWords(
    uint256 requestId,
    uint256[] memory randomWords
) internal override {
    uint256 tokenId = s_requestIdToTokenId[requestId];

    // Use randomWords to select questions
    uint256[] memory selectedQuestions = new uint256[](5);
    for (uint8 i = 0; i < 5; i++) {
        selectedQuestions[i] = randomWords[i] % s_numberOfQuestions;
        // Handle uniqueness...
    }

    s_tokenIdToQuestions[tokenId] = selectedQuestions;
    emit YodhaEnteredGurukul(s_tokenIdToOwner[tokenId], tokenId, selectedQuestions);
}
```

**Implementation Checklist**:
- [ ] Inherit VRFV2PlusWrapperConsumerBase
- [ ] Add request mapping (requestId → tokenId)
- [ ] Split enterGurukul into request + callback
- [ ] Update constructor with VRF wrapper address
- [ ] Implement fulfillRandomWords
- [ ] Update all tests
- [ ] Deploy to testnet
- [ ] Test end-to-end flow

**Testing**:
- [ ] Enter Gurukul
- [ ] Wait for callback (~3-6 seconds)
- [ ] Verify questions assigned
- [ ] Answer questions
- [ ] Update traits
- [ ] Complete full training cycle

---

### Day 9-12: Kurukshetra.sol Migration (MOST COMPLEX)

#### Current VRF Usage (Lines 560, 583, 634, 657)
```solidity
// Used in _executeYodhaMove() for success rate calculation
uint256 randomNumber = uint256(_revertibleRandom()) % 10000;
if (randomNumber <= successRate) {
    // Success!
}
```

#### Problem: VRF Called 4 Times Per Round!
```
Round 1:
├─ Yodha1 STRIKE  → VRF call #1
├─ Yodha1 success check → randomNumber
├─ Yodha2 DODGE → VRF call #2
└─ Yodha2 success check → randomNumber

Round 2:
├─ Yodha1 TAUNT → VRF call #3
└─ Yodha2 SPECIAL → VRF call #4
...
```

#### Solution: Batch VRF Requests

**Strategy**: Request all random numbers needed for entire battle upfront

```solidity
// NEW: Battle states
enum BattleState {
    NOT_STARTED,
    BETTING_OPEN,
    WAITING_FOR_RANDOMNESS,
    ROUND_1,
    ROUND_2,
    ROUND_3,
    ROUND_4,
    ROUND_5,
    FINISHED
}

BattleState private s_battleState;
uint256[] private s_battleRandomness; // Store all random numbers
uint256 private s_randomnessIndex; // Track which one to use next

// Modified flow:
function startGame() external {
    // ... existing checks ...

    s_battleState = BattleState.WAITING_FOR_RANDOMNESS;

    // Request 20 random numbers (4 per round × 5 rounds)
    uint256 requestId = requestRandomnessPayInNative(
        CALLBACK_GAS_LIMIT,
        REQUEST_CONFIRMATIONS,
        20, // NUM_WORDS
        bytes("")
    );

    s_pendingRandomnessRequests[requestId] = true;
    emit RandomnessRequested(requestId);
}

function fulfillRandomWords(
    uint256 requestId,
    uint256[] memory randomWords
) internal override {
    require(s_pendingRandomnessRequests[requestId], "Invalid request");

    // Store all random numbers
    s_battleRandomness = randomWords;
    s_randomnessIndex = 0;
    s_battleState = BattleState.ROUND_1;

    emit RandomnessFulfilled(requestId);
    emit BattleReady();
}

function battle(
    PlayerMoves _yodhaOneMove,
    PlayerMoves _yodhaTwoMove,
    bytes memory _signedData
) external {
    require(s_battleState >= BattleState.ROUND_1, "Not ready");

    // Use pre-fetched randomness
    // No more VRF calls during battle!
}

function _getNextRandom() private returns (uint64) {
    require(s_randomnessIndex < s_battleRandomness.length, "Out of randomness");
    uint256 random = s_battleRandomness[s_randomnessIndex];
    s_randomnessIndex++;
    return uint64(random % type(uint64).max);
}
```

**Major Refactoring Required**:

1. **Battle Flow Changes**:
   ```
   OLD:
   initializeGame → bet → startGame → battle (with VRF) → battle → ...

   NEW:
   initializeGame → bet → startGame → requestVRF → (wait) →
   callback → battle (no VRF) → battle → ...
   ```

2. **State Management**:
   - Add BattleState enum
   - Track randomness array
   - Handle callback timing
   - Update all state transitions

3. **Frontend Impact**:
   - Show "Waiting for randomness..." state
   - Poll for callback completion
   - Adjust UI flow

**Implementation Checklist (3-4 days)**:
- [ ] Day 9: Design new battle state machine
- [ ] Day 9: Create VRF integration plan
- [ ] Day 10: Implement randomness batching
- [ ] Day 10: Refactor battle() function
- [ ] Day 11: Update state management
- [ ] Day 11: Implement fulfillRandomWords
- [ ] Day 12: Write comprehensive tests
- [ ] Day 12: Deploy and test on testnet

**Testing Priority (Critical)**:
- [ ] Battle initialization
- [ ] VRF request successful
- [ ] Callback receives randomness
- [ ] All 5 rounds execute correctly
- [ ] Randomness distribution is fair
- [ ] Edge cases (no randomness, timeout, etc.)
- [ ] Gas costs acceptable
- [ ] Frontend integration works

---

### Day 12: KurukshetraFactory.sol

**Complexity**: ⭐⭐ MEDIUM
**Changes**: Update constructor with VRF address

```solidity
// OLD constructor
constructor(
    uint256 _costToInfluence,
    uint256 _costToDefluence,
    address _rannTokenAddress,
    address _nearAiPublicKey,
    address _cadenceArch, // ← REMOVE
    address _yodhaNFTCollection,
    uint256 _betAmount
) {
    // Create arenas with _cadenceArch
}

// NEW constructor
constructor(
    uint256 _costToInfluence,
    uint256 _costToDefluence,
    address _rannTokenAddress,
    address _nearAiPublicKey,
    address _vrfWrapper, // ← ADD
    address _yodhaNFTCollection,
    uint256 _betAmount
) {
    // Create arenas with _vrfWrapper
    Kurukshetra arena1 = new Kurukshetra(
        _costToInfluence,
        _costToDefluence,
        _rannTokenAddress,
        _nearAiPublicKey,
        _vrfWrapper, // ← Pass VRF wrapper
        _yodhaNFTCollection,
        _betAmount,
        IYodhaNFT.Ranking.UNRANKED
    );
    // ... repeat for all 5 arenas
}
```

**Implementation**: 1-2 hours
**Testing**: 2 hours

---

## Phase 3: AI Agent Migration
**Duration**: Days 13-17 (Oct 22-26)
**Goal**: Critical AI on Somnia, others functional

### AI Migration Strategy: HYBRID APPROACH

#### Option Analysis

| Approach | Pros | Cons | Recommended |
|----------|------|------|-------------|
| **Keep All on NEAR** | ✅ Fast, ✅ Proven | ❌ Not "Somnia AI" | ❌ No |
| **Move All to Somnia** | ✅ Full integration | ❌ Risky, ❌ Time | ❌ No |
| **Hybrid** | ✅ Best of both | ⚠️ Complexity | ✅ **YES** |

#### Hybrid Implementation

**Somnia AI**:
- ✅ move_choser (CRITICAL for battles)
- Reasoning: Showcases Somnia AI, core differentiator

**NEAR AI (Fallback)**:
- traits-generator
- psychological-answer-analyzer
- attributes-generator
- Reasoning: Less critical, proven working

### Day 13-15: move_choser Migration to Somnia

**Current Flow**:
```
Battle Round Start
  ↓
Frontend calls /api/near-ai-moves
  ↓
Backend calls NEAR AI agent
  ↓
AI returns {agent_1: "dodge", agent_2: "recover"}
  ↓
Backend signs response
  ↓
Frontend calls battle() with signature
```

**New Flow (Somnia AI)**:
```
Battle Round Start
  ↓
Frontend calls /api/somnia-ai-moves
  ↓
Backend calls Somnia AI SDK
  ↓
AI processes on Somnia (Google Cloud integration)
  ↓
Returns {agent_1: "dodge", agent_2: "recover"}
  ↓
Backend signs response
  ↓
Frontend calls battle() with signature
```

**Implementation Steps**:
1. Research Somnia AI SDK (Day 13)
2. Create Somnia AI agent (Day 14)
3. Migrate move_choser logic (Day 14)
4. Test decision quality (Day 15)
5. Compare vs NEAR AI baseline (Day 15)
6. Update backend API (Day 15)

**Success Criteria**:
- [ ] AI makes valid move choices
- [ ] Decision quality ≥ NEAR AI
- [ ] Latency < 3 seconds
- [ ] Cost acceptable
- [ ] Signature verification works

### Day 16-17: Keep Secondary Agents on NEAR

**Why Keep on NEAR**:
1. ✅ Already working and tested
2. ✅ Less critical than move_choser
3. ✅ Saves development time
4. ✅ Risk mitigation
5. ✅ Can migrate post-hackathon

**Minimal Changes Needed**:
- Update signature verification (if needed)
- Test with Somnia contracts
- Ensure cross-chain auth works

---

## Phase 4: Frontend & Integration
**Duration**: Days 18-21 (Oct 27-30)
**Goal**: Complete dApp working on Somnia

### Day 18: Network Configuration

**Files to Update**:

1. **frontend/src/config/chains.ts**:
```typescript
export const somniaTestnet = {
  id: 50312,
  name: 'Somnia Testnet',
  network: 'somnia-testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Somnia Test Token',
    symbol: 'STT',
  },
  rpcUrls: {
    default: {
      http: ['https://dream-rpc.somnia.network/'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Somnia Explorer',
      url: 'https://shannon-explorer.somnia.network/',
    },
  },
  testnet: true,
};
```

2. **frontend/src/constants.ts**:
```typescript
export const CONTRACTS = {
  RANN_TOKEN: '0x...', // Deployed address
  YODHA_NFT: '0x...',
  KURUKSHETRA_FACTORY: '0x...',
  BAZAAR: '0x...',
  GURUKUL: '0x...',
} as const;

export const SOMNIA_TESTNET = {
  chainId: 50312,
  rpcUrl: 'https://dream-rpc.somnia.network/',
  explorer: 'https://shannon-explorer.somnia.network/',
  vrfWrapper: '0x763cC914d5CA79B04dC4787aC14CcAd780a16BD2',
};
```

3. **frontend/src/rainbowKitConfig.tsx**:
```typescript
import { somniaTestnet } from './config/chains';

export const config = getDefaultConfig({
  appName: 'RANN - AI Battle Arena',
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID!,
  chains: [somniaTestnet], // Changed from flowTestnet
  ssr: true,
});
```

### Day 19: API Routes Update

**Files to Update**:

1. **frontend/src/app/api/game-master/route.ts**:
```typescript
const provider = new ethers.JsonRpcProvider(
  'https://dream-rpc.somnia.network/'
);
```

2. **frontend/src/app/api/somnia-ai-moves/route.ts** (NEW):
```typescript
// Call Somnia AI instead of NEAR
export async function POST(req: Request) {
  const { battleState } = await req.json();

  // Call Somnia AI SDK
  const moves = await callSomniaAI(battleState);

  // Sign and return
  const signature = signMoves(moves);
  return Response.json({ moves, signature });
}
```

### Day 20: Testing & Bug Fixes

**End-to-End Testing**:
- [ ] Wallet connection
- [ ] Mint RANN tokens
- [ ] Create Yodha NFT
- [ ] Enter Gurukul (test VRF callback)
- [ ] Train Yodha
- [ ] Initialize battle
- [ ] Place bets
- [ ] Start battle (test VRF callback)
- [ ] Execute all 5 rounds
- [ ] Claim rewards
- [ ] Trade in Bazaar

**Browser Compatibility**:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Mobile (iOS/Android)

**Performance**:
- [ ] Load time < 3 seconds
- [ ] No console errors
- [ ] Smooth animations
- [ ] Real-time updates work

### Day 21: UI/UX Polish

**Improvements**:
- [ ] Add "Waiting for VRF..." indicators
- [ ] Improve loading states
- [ ] Better error messages
- [ ] Transaction confirmations
- [ ] Success animations
- [ ] Mobile optimization

---

## Phase 5: Final Polish & Submission
**Duration**: Days 22-24 (Oct 31 - Nov 2)
**Goal**: Submission ready

### Day 22: Documentation

**Update All Docs**:
- [ ] README.md (Somnia info)
- [ ] MIGRATION.md (lessons learned)
- [ ] Contract NatSpec comments
- [ ] API documentation
- [ ] Deployment guide

**Add New Docs**:
- [ ] SOMNIA_INTEGRATION.md
- [ ] VRF_GUIDE.md
- [ ] AI_AGENTS.md

### Day 23: Demo Video (≤5 minutes)

**Script Outline**:
```
0:00-0:30 - Introduction
  - What is RANN?
  - AI-powered autonomous battles
  - Built on Somnia

0:30-1:00 - Show the Problem
  - Traditional games: manual control
  - Predictable outcomes
  - No true ownership

1:00-2:00 - Our Solution
  - AI agents make decisions
  - On-chain autonomy
  - Dynamic NFT traits
  - Real economic value

2:00-3:30 - Live Demo
  - Create warrior NFT
  - Train with AI
  - Battle autonomously
  - Show AI decision-making
  - Claim rewards

3:30-4:30 - Somnia Integration
  - Chainlink VRF for randomness
  - Somnia AI agents
  - 1M TPS performance
  - Sub-cent fees

4:30-5:00 - Call to Action
  - Try it now
  - Join the revolution
  - Thank you
```

**Production**:
- [ ] Screen recording (OBS)
- [ ] Voiceover (clear audio)
- [ ] Music (royalty-free)
- [ ] Subtitles
- [ ] Thumbnail
- [ ] Upload to YouTube

### Day 24: Final Review & Submit

**Hackathon Checklist**:
- [ ] Public GitHub repository
- [ ] 2+ commits (we have many!)
- [ ] Detailed README
- [ ] Open source license (MIT)
- [ ] Working dApp on Somnia testnet
- [ ] Contract addresses documented
- [ ] Demo video (≤5 min)

**Submission**:
- [ ] Fill DoraHacks form
- [ ] Submit GitHub link
- [ ] Submit demo video
- [ ] Add project description
- [ ] List tech stack
- [ ] Note innovations

**Final Tests**:
- [ ] All links work
- [ ] Video plays correctly
- [ ] Contracts verified
- [ ] dApp accessible
- [ ] No critical bugs

---

## Risk Management

### Critical Risks

#### 🔴 RISK 1: VRF Callback Latency Breaks UX
**Probability**: Medium (40%)
**Impact**: High

**Mitigation**:
- Clear UI feedback ("Waiting for randomness...")
- Progress indicators
- Estimated time display
- Allow users to do other things while waiting

**Contingency**:
- Increase battle round timing
- Batch more operations
- Pre-request randomness where possible

---

#### 🔴 RISK 2: Battle Refactoring Introduces Bugs
**Probability**: Medium (50%)
**Impact**: Critical

**Mitigation**:
- Comprehensive testing
- Keep Flow version as reference
- Incremental changes
- Extensive unit tests
- Integration tests
- Manual testing

**Contingency**:
- Rollback to simpler VRF pattern
- Request randomness per round (slower but safer)
- Extended testing timeline

---

#### 🟡 RISK 3: Somnia AI SDK Learning Curve
**Probability**: Medium (40%)
**Impact**: Medium

**Mitigation**:
- Start early (Day 13)
- Hybrid approach (keep NEAR as backup)
- Engage Somnia community
- Review Google Cloud AI docs

**Contingency**:
- Keep all AI on NEAR
- Focus on contract migration excellence
- Add Somnia AI post-hackathon

---

#### 🟡 RISK 4: Time Overrun
**Probability**: Medium (30%)
**Impact**: High

**Mitigation**:
- Buffer days built in
- Daily progress tracking
- MVP-first approach
- Cut non-essential features

**Contingency Timeline**:
```
If behind by Day 15:
- Skip secondary AI migration
- Focus on core contracts + move_choser
- Basic frontend integration
- Skip UI polish

If behind by Day 20:
- Submit MVP version
- Document known issues
- Promise post-hackathon updates
```

---

## Success Metrics

### MVP (Minimum Viable Product)
**Required for submission**:
- [ ] All 6 contracts on Somnia testnet
- [ ] VRF working (even if slow)
- [ ] At least move_choser AI functional
- [ ] Basic frontend connects to Somnia
- [ ] Can complete one full battle
- [ ] Demo video created
- [ ] GitHub repo public

**Probability**: 95%

---

### Competitive Product
**Strong hackathon entry**:
- [ ] All contracts optimized
- [ ] VRF fast and reliable
- [ ] move_choser on Somnia AI
- [ ] Polished frontend
- [ ] All features working
- [ ] Good demo video
- [ ] Clean documentation

**Probability**: 75%

---

### Winning Product
**1st place level**:
- [ ] All competitive features
- [ ] All 4 AI agents on Somnia
- [ ] Innovative Somnia-specific features
- [ ] Excellent UX
- [ ] Professional demo video
- [ ] Comprehensive docs
- [ ] Active community engagement

**Probability**: 50%

---

## Daily Tracking

### Progress Log Template
```markdown
## Day X (Date)

### Planned:
- [ ] Task 1
- [ ] Task 2
- [ ] Task 3

### Completed:
- [x] Task 1 ✅
- [ ] Task 2 ⏳ (in progress)
- [ ] Task 3 ❌ (blocked)

### Blockers:
- Issue 1: Description and plan

### Tomorrow:
- Priority 1
- Priority 2

### Mood: 😊 / 😐 / 😓
```

---

## Key Decisions Made

### 1. VRF Strategy: Batch Requests ✅
**Decision**: Pre-fetch all randomness for battle
**Rationale**: Reduces callback overhead, predictable UX
**Trade-off**: Larger upfront cost, but better UX

### 2. AI Strategy: Hybrid ✅
**Decision**: move_choser on Somnia, others on NEAR
**Rationale**: Showcases Somnia AI, minimizes risk
**Trade-off**: Some complexity, but balanced approach

### 3. Testing Strategy: Progressive ✅
**Decision**: Test each contract before moving to next
**Rationale**: Catch issues early, build confidence
**Trade-off**: Slower initially, but fewer late bugs

### 4. Frontend Strategy: Minimal Changes ✅
**Decision**: Update configuration, keep existing UI
**Rationale**: Focus time on contracts and AI
**Trade-off**: Less Somnia-specific branding, but faster

---

## Conclusion

### Feasibility: ✅ HIGH

**Why We Can Win**:
1. ✅ Already have working game
2. ✅ Proven AI integration
3. ✅ Somnia is EVM-compatible
4. ✅ Chainlink VRF is standard
5. ✅ 18 days is sufficient
6. ✅ Team is experienced

### Timeline: ⚠️ TIGHT but ACHIEVABLE

**Buffer Built In**:
- 4 days buffer for unexpected issues
- MVP achievable by Day 20
- Days 21-24 for polish and submission

### Confidence: 75%

**Strong Confidence In**:
- ✅ Contract migration
- ✅ VRF integration
- ✅ Frontend updates
- ✅ Basic submission

**Medium Confidence In**:
- ⚠️ Full AI migration
- ⚠️ Advanced Somnia features
- ⚠️ Winning 1st place

**Recommendation**: **PROCEED WITH EXECUTION**

---

## Next Immediate Actions

### TODAY (Within 1 hour):
1. Join Telegram: https://t.me/+XHq0F0JXMyhmMzM0
2. Request testnet tokens in #ai-hackathon channel
3. Configure .env file

### TODAY (Within 3 hours):
4. Deploy RannToken to Somnia testnet
5. Verify deployment on explorer
6. Test basic interactions

### TODAY (Before end of day):
7. Update MIGRATION.md with Day 1 progress
8. Plan tomorrow's work in detail
9. Review Chainlink VRF docs

---

**Let's build something amazing and win $2,500!** 🚀🎮🏆
