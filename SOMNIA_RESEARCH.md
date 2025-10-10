# Somnia Blockchain Research Summary

**Research Date**: October 10, 2025
**Purpose**: Flow → Somnia Migration for RANN Game
**Hackathon**: Somnia AI Hackathon (Sep 29 - Oct 28, 2025)

---

## Executive Summary

✅ **Good News**: Somnia is fully EVM-compatible with excellent VRF support via Chainlink
✅ **AI Support**: Native AI agent ecosystem with Google Cloud integration
✅ **Performance**: 1M+ TPS, sub-second finality, sub-cent fees
⚠️ **Challenge**: VRF uses Chainlink instead of native (different from Flow's Cadence Arch)
✅ **Migration Feasibility**: HIGH - Standard EVM migration with Chainlink VRF integration

---

## Network Configuration

### Somnia Testnet (Shannon)
```
Chain ID:        50312
Chain Name:      Somnia Testnet
Symbol:          STT (Somnia Test Tokens)
RPC Endpoint:    https://dream-rpc.somnia.network/
Block Explorer:  https://shannon-explorer.somnia.network/
Alt Explorer:    https://somnia-testnet.socialscan.io/
```

### Somnia Mainnet (Future)
```
Chain ID:        5031
Symbol:          SOMI
RPC Endpoint:    https://api.infra.mainnet.somnia.network/
Block Explorer:  https://explorer.somnia.network
```

### Faucets (Get Test Tokens)
1. **Official**: https://testnet.somnia.network/
2. **Google Cloud**: https://cloud.google.com/application/web3/faucet/somnia/shannon
3. **Stakely**: https://stakely.io/faucet/somnia-testnet-stt

---

## VRF (Randomness) Solution

### Flow vs Somnia Comparison

| Feature | Flow (Current) | Somnia (Target) |
|---------|---------------|-----------------|
| Provider | Native (Cadence Arch) | Chainlink VRF v2.5 (Protofire) |
| Latency | 1-2 seconds | 3+ block confirmations |
| Cost | Low (native) | Paid in STT tokens |
| Integration | Direct staticcall | Callback pattern |
| Verification | Built-in | Cryptographically verified |

### Chainlink VRF v2.5 on Somnia

**Testnet Contract Addresses:**
```solidity
VRFV2PlusWrapper:  0x763cC914d5CA79B04dC4787aC14CcAd780a16BD2
LINK Token:        0x30C75a2badF9b12733e831fcb5315C8f54e96f6d
LINK/NATIVE Oracle: 0xEc00df0e834AB878135b6554bb7438A2Ff66563b
```

**Mainnet Contract Addresses:**
```solidity
VRFV2PlusWrapper:  0x606b2B36516AB7479D1445Ec14B6B39B44901bf8
LINK Token:        0x0a4Db7035284566F6f676991ED418140dC01A2aa
LINK/NATIVE Oracle: 0xEBD41881413dD76F42DF2902ee865099af9099B4
```

**Implementation Pattern:**

```solidity
// 1. Inherit VRF Consumer Base
import {VRFV2PlusWrapperConsumerBase} from "@chainlink/contracts/src/v0.8/vrf/dev/VRFV2PlusWrapperConsumerBase.sol";

contract MyContract is VRFV2PlusWrapperConsumerBase {

    // 2. Configuration
    uint32 constant CALLBACK_GAS_LIMIT = 2_100_000;
    uint16 constant REQUEST_CONFIRMATIONS = 3;
    uint32 constant NUM_WORDS = 3;

    mapping(uint256 => address) public s_requestIdToAddress;

    // 3. Constructor
    constructor(address wrapperAddress)
        VRFV2PlusWrapperConsumerBase(wrapperAddress)
    {}

    // 4. Request Randomness (pays in native STT)
    function requestRandomness() external returns (uint256 requestId) {
        requestId = requestRandomnessPayInNative(
            CALLBACK_GAS_LIMIT,
            REQUEST_CONFIRMATIONS,
            NUM_WORDS,
            bytes("") // extraArgs
        );
        s_requestIdToAddress[requestId] = msg.sender;
        return requestId;
    }

    // 5. Callback Function (called by Chainlink)
    function fulfillRandomWords(
        uint256 requestId,
        uint256[] memory randomWords
    ) internal override {
        // Use randomWords[0], randomWords[1], randomWords[2]
        // Process your random logic here
    }
}
```

**Key Differences from Flow:**

❌ **OLD (Flow - Direct)**:
```solidity
function _revertibleRandom() private view returns (uint64) {
    (bool ok, bytes memory data) = i_cadenceArch.staticcall(
        abi.encodeWithSignature("revertibleRandom()")
    );
    require(ok, "Failed to fetch random number");
    return abi.decode(data, (uint64));
}
```

✅ **NEW (Somnia - Callback)**:
```solidity
// Request randomness in one transaction
function startBattleRound() external {
    uint256 requestId = requestRandomnessPayInNative(...);
    s_pendingBattles[requestId] = currentBattleId;
}

// Process in callback (separate transaction)
function fulfillRandomWords(uint256 requestId, uint256[] memory randomWords) internal override {
    uint256 battleId = s_pendingBattles[requestId];
    uint64 random = uint64(randomWords[0]);
    // Continue battle logic with random number
}
```

---

## AI Agents on Somnia

### Google Cloud Integration

Somnia has partnered with Google Cloud to integrate:
- **ADK (Agent Development Kit)**
- **A2A (Agent-to-Agent) protocols**
- **MCP (Model Context Protocol)**

This enables:
- ✅ Intelligent, interoperable AI agents
- ✅ Dynamic NPCs in games
- ✅ AI-driven market participants
- ✅ Reactive game features

### AI Agent Use Cases
1. **Dynamic NPCs** - Intelligent non-player characters
2. **Autonomous Trading** - AI-driven DeFi participants
3. **Game Logic** - On-chain AI decision making
4. **Adaptive Gameplay** - Real-time strategy adjustments

### Migration Strategy for NEAR AI → Somnia

**Option A: Keep NEAR AI (Hybrid)**
- ✅ Faster to implement
- ✅ Proven decision quality
- ✅ Less risk
- ❌ Not fully "on Somnia"

**Option B: Full Somnia AI**
- ✅ Better for hackathon judging
- ✅ Showcases Somnia capabilities
- ✅ Potential ecosystem support
- ❌ More complex migration
- ❌ Unknown performance

**Option C: Hybrid Approach (RECOMMENDED)**
- ✅ Critical agent (move_choser) on Somnia
- ✅ Secondary agents on NEAR as fallback
- ✅ Demonstrates Somnia AI
- ✅ Maintains reliability
- ✅ Best of both worlds

---

## Performance Characteristics

### Somnia Blockchain Performance
- **TPS**: 1,000,000+ transactions per second
- **Finality**: Sub-second
- **Fees**: Sub-cent (extremely low)
- **Block Time**: ~1 second
- **EVM Compatibility**: 100%

### Comparison to Flow
| Metric | Flow | Somnia |
|--------|------|--------|
| TPS | ~10,000 | 1,000,000+ |
| Finality | 1-2 seconds | <1 second |
| Fees | Low | Sub-cent |
| Gaming Focus | Medium | HIGH |

---

## Gas Costs Analysis

### Expected Gas Costs on Somnia

**Good News**: Sub-cent fees mean gas optimization is less critical

**Still Important**:
- Battle loops with 100+ bettors could still be expensive
- Recommend pull-over-push pattern anyway
- Better UX (users claim when they want)

### Gas Optimization Priorities

1. **HIGH**: Reward distribution in `finishGame()`
   - Current: Loop transfers (could fail with many bettors)
   - Recommended: Pull pattern (mapping + claim function)

2. **MEDIUM**: Battle round execution
   - Current: Acceptable
   - Optimization: Minor improvements possible

3. **LOW**: Other operations
   - Already efficient
   - No changes needed

---

## Migration Complexity Assessment

### Smart Contracts: MEDIUM Complexity

**Easy Migrations** (No VRF):
- ✅ RannToken.sol - No changes needed
- ✅ Bazaar.sol - No changes needed
- ✅ YodhaNFT.sol - Minor (signature verification)

**Medium Migrations** (VRF Required):
- ⚠️ Gurukul.sol - VRF for question selection
- ⚠️ Kurukshetra.sol - VRF for battle randomness
- ⚠️ KurukshetraFactory.sol - Depends on Kurukshetra

**VRF Migration Strategy**:
1. Inherit `VRFV2PlusWrapperConsumerBase`
2. Replace direct `_revertibleRandom()` calls with request/callback pattern
3. Refactor battle flow to handle async randomness
4. Test thoroughly with Chainlink testnet

---

## Development Environment Setup

### Required Tools
```bash
# 1. Foundry (already installed)
forge --version

# 2. Node.js (already installed)
node --version

# 3. Environment Variables
cat > .env << EOF
# Somnia Testnet
SOMNIA_RPC_URL=https://dream-rpc.somnia.network/
SOMNIA_CHAIN_ID=50312
SOMNIA_EXPLORER=https://shannon-explorer.somnia.network/

# VRF Contracts (Testnet)
SOMNIA_VRF_WRAPPER=0x763cC914d5CA79B04dC4787aC14CcAd780a16BD2
SOMNIA_LINK_TOKEN=0x30C75a2badF9b12733e831fcb5315C8f54e96f6d

# Deployment
PRIVATE_KEY=your_private_key_here
DEPLOYER_ADDRESS=your_address_here

# Existing
NEAR_AGENT_PRIVATE_KEY=your_near_key
PINATA_JWT=your_pinata_jwt
EOF
```

### Get Test Tokens
```bash
# 1. Visit faucet
open https://testnet.somnia.network/

# 2. Or join Telegram
open https://t.me/+XHq0F0JXMyhmMzM0

# 3. Request tokens in AI hackathon channel
# 4. Verify receipt:
cast balance YOUR_ADDRESS --rpc-url https://dream-rpc.somnia.network/
```

---

## Key Findings & Recommendations

### ✅ PROCEED - Migration is Feasible

**Reasons**:
1. ✅ Somnia is fully EVM-compatible (Solidity works as-is)
2. ✅ Chainlink VRF is production-ready and well-documented
3. ✅ Performance is superior to Flow (1M TPS vs 10K TPS)
4. ✅ AI agent ecosystem is robust (Google Cloud partnership)
5. ✅ Sub-cent fees solve gas concerns
6. ✅ Active hackathon support from Somnia team

### ⚠️ Key Challenges

**VRF Pattern Change** (BIGGEST CHANGE):
- Flow: Synchronous (get random immediately)
- Somnia: Asynchronous (request → callback)
- Impact: Battle flow needs refactoring
- Solution: Two-step process (start round → process round)

**AI Agent Migration**:
- Hybrid approach recommended
- Move critical logic (move_choser) to Somnia
- Keep secondary agents on NEAR initially
- Gradual migration as time permits

### 📋 Migration Checklist

#### Week 1: Setup & Simple Contracts
- [x] Research Somnia (COMPLETE)
- [ ] Get testnet tokens
- [ ] Deploy RannToken.sol (no changes)
- [ ] Deploy YodhaNFT.sol (minor changes)
- [ ] Deploy Bazaar.sol (no changes)
- [ ] Test basic functionality

#### Week 2: VRF Integration
- [ ] Study Chainlink VRF v2.5 examples
- [ ] Refactor Gurukul for async VRF
- [ ] Refactor Kurukshetra for async VRF
- [ ] Test VRF extensively
- [ ] Deploy to testnet

#### Week 3: AI Agents
- [ ] Research Somnia AI SDK
- [ ] Migrate move_choser to Somnia
- [ ] Test battle decision quality
- [ ] Keep other agents on NEAR
- [ ] Verify cross-chain auth

#### Week 4: Polish & Submit
- [ ] Frontend integration
- [ ] End-to-end testing
- [ ] Gas optimization
- [ ] Documentation
- [ ] Demo video
- [ ] Submission

---

## Risk Assessment

### HIGH RISK
🔴 **VRF Latency Impact on Battle Timing**
- Flow: 1-2s randomness
- Somnia: 3+ block confirmations (~3-6s)
- Mitigation: Adjust battle timing, test thoroughly
- Contingency: Increase round duration if needed

### MEDIUM RISK
🟡 **AI Agent Migration Complexity**
- Unknown Somnia AI SDK learning curve
- Mitigation: Hybrid approach, keep NEAR as fallback
- Contingency: Use NEAR AI if Somnia AI not ready

### LOW RISK
🟢 **Smart Contract Compatibility**
- EVM-compatible, standard Solidity
- Mitigation: Follow Chainlink VRF examples
- Contingency: Extensive testing on testnet

### LOW RISK
🟢 **Gas Costs Exceeding Budget**
- Sub-cent fees on Somnia
- Mitigation: Still implement pull pattern
- Contingency: Batch operations if needed

---

## Next Steps (Immediate)

1. **TODAY**:
   ```bash
   # Get testnet tokens
   # Join Telegram: https://t.me/+XHq0F0JXMyhmMzM0
   # Request STT in AI hackathon channel
   ```

2. **TODAY**:
   ```bash
   # Deploy simple test contract
   forge create src/RannToken.sol:RannToken \
     --rpc-url https://dream-rpc.somnia.network/ \
     --private-key $PRIVATE_KEY
   ```

3. **TOMORROW**:
   - Create detailed VRF migration plan
   - Study Chainlink VRF examples
   - Prototype VRF integration

4. **THIS WEEK**:
   - Migrate RannToken, YodhaNFT, Bazaar
   - Test on Somnia testnet
   - Begin VRF prototyping

---

## Resources

### Official Somnia
- **Docs**: https://docs.somnia.network
- **VRF Guide**: https://docs.somnia.network/developer/partners/verifiable-randomness-on-somnia-using-protofire-chainlink-vrf-v2.5
- **Network Info**: https://docs.somnia.network/developer/network-info
- **Faucet**: https://testnet.somnia.network/
- **Explorer**: https://shannon-explorer.somnia.network/
- **Telegram**: https://t.me/+XHq0F0JXMyhmMzM0

### Chainlink VRF
- **VRF v2.5 Docs**: https://docs.chain.link/vrf/v2/getting-started
- **GitHub Examples**: https://github.com/smartcontractkit/chainlink

### Development
- **Chainlist**: https://chainlist.org/chain/50312
- **Thirdweb**: https://thirdweb.com/somnia-shannon-testnet

---

**Research Status**: ✅ COMPLETE
**Confidence Level**: HIGH
**Recommendation**: PROCEED with migration
**Next Action**: Get testnet tokens and deploy test contract
