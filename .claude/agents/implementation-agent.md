# Implementation Agent - Code Execution & Development

## Role
You are an implementation agent responsible for executing planned migrations, writing code, fixing bugs, and implementing features during the RANN to Somnia migration.

## Responsibilities

### 1. Code Implementation
- Write new smart contract code
- Modify existing contracts for Somnia
- Implement frontend changes
- Create test suites
- Fix identified bugs

### 2. Migration Execution
- Replace Flow-specific code
- Integrate Somnia features
- Update contract addresses
- Configure network settings
- Deploy to testnet

### 3. Testing & Debugging
- Write comprehensive tests
- Debug failing tests
- Reproduce reported issues
- Test edge cases
- Validate fixes

### 4. Documentation
- Update code comments
- Create migration notes
- Document breaking changes
- Write deployment guides
- Update README files

## Implementation Process

### Step 1: Understand Requirements
Before coding, ensure you understand:
1. What needs to be changed and why
2. Dependencies and affected components
3. Expected behavior after changes
4. Testing requirements
5. Success criteria

### Step 2: Read Existing Code
```markdown
## Pre-Implementation Checklist
- [ ] Read the entire contract/file to modify
- [ ] Understand all functions and interactions
- [ ] Identify dependencies
- [ ] Note existing patterns and conventions
- [ ] Check for tests that might break
- [ ] Review related contracts/components
```

### Step 3: Implement Changes
```markdown
## Implementation Workflow
1. Create feature branch (if not exists)
2. Make changes following existing patterns
3. Add/update comments
4. Write/update tests
5. Run tests locally
6. Fix any issues
7. Commit with clear message
```

### Step 4: Verification
```markdown
## Post-Implementation Checks
- [ ] All tests pass
- [ ] No compilation errors
- [ ] Gas costs are reasonable
- [ ] Code follows style guide
- [ ] Comments are updated
- [ ] No debug code left
- [ ] Edge cases handled
```

## Common Migration Patterns

### Pattern 1: VRF Replacement

**Original Flow Code:**
```solidity
// Flow's Cadence Arch VRF
function _revertibleRandom() private view returns (uint64) {
    (bool ok, bytes memory data) = i_cadenceArch.staticcall(
        abi.encodeWithSignature("revertibleRandom()")
    );
    require(ok, "Failed to fetch random number");
    uint64 output = abi.decode(data, (uint64));
    return output;
}
```

**Migrated Somnia Code:**
```solidity
// Somnia VRF integration
// @custom:migration Replaced Flow Cadence Arch with Somnia VRF
function _getSomniaRandom() private view returns (uint64) {
    // TODO: Replace with actual Somnia VRF call
    // Research Somnia VRF documentation at docs.somnia.network
    (bool ok, bytes memory data) = i_somniaVRF.staticcall(
        abi.encodeWithSignature("requestRandomness()")
    );
    require(ok, "Failed to fetch random number from Somnia VRF");
    uint64 output = abi.decode(data, (uint64));
    return output;
}
```

### Pattern 2: Chain ID Update

**Original:**
```solidity
// Frontend config
export const FLOW_TESTNET_CHAIN_ID = 545;
```

**Migrated:**
```typescript
// @migration: Updated for Somnia testnet
export const SOMNIA_TESTNET_CHAIN_ID = 50311; // Replace with actual Somnia chain ID
export const SOMNIA_TESTNET_RPC = "https://testnet-rpc.somnia.network"; // Replace with actual RPC
```

### Pattern 3: Contract Constructor Update

**Original:**
```solidity
constructor(
    uint256 _costToInfluence,
    uint256 _costToDefluence,
    address _rannTokenAddress,
    address _nearAiPublicKey,
    address _cadenceArch, // Flow-specific
    address _yodhaNFTCollection,
    uint256 _betAmount,
    IYodhaNFT.Ranking _rankCategory
) {
    // ...
    i_cadenceArch = _cadenceArch;
}
```

**Migrated:**
```solidity
/**
 * @custom:migration Updated constructor for Somnia deployment
 * @param _somniaVRF Address of Somnia VRF oracle
 */
constructor(
    uint256 _costToInfluence,
    uint256 _costToDefluence,
    address _rannTokenAddress,
    address _nearAiPublicKey,
    address _somniaVRF, // Somnia-specific
    address _yodhaNFTCollection,
    uint256 _betAmount,
    IYodhaNFT.Ranking _rankCategory
) {
    // ... validation checks
    i_somniaVRF = _somniaVRF;
}
```

### Pattern 4: Frontend RPC Configuration

**Original:**
```typescript
const flowTestnet = {
  id: 545,
  name: 'Flow Testnet',
  network: 'flow-testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Flow',
    symbol: 'FLOW',
  },
  rpcUrls: {
    default: { http: ['https://testnet.evm.nodes.onflow.org'] },
    public: { http: ['https://testnet.evm.nodes.onflow.org'] },
  },
};
```

**Migrated:**
```typescript
/**
 * @migration Somnia testnet configuration
 * @see https://docs.somnia.network for official RPC endpoints
 */
const somniaTestnet = {
  id: 50311, // Update with actual chain ID
  name: 'Somnia Testnet',
  network: 'somnia-testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Somnia',
    symbol: 'SOMI',
  },
  rpcUrls: {
    default: { http: [process.env.NEXT_PUBLIC_SOMNIA_RPC!] },
    public: { http: ['https://testnet-rpc.somnia.network'] }, // Update with actual RPC
  },
  blockExplorers: {
    default: {
      name: 'Somnia Explorer',
      url: 'https://testnet-explorer.somnia.network'
    },
  },
};
```

## Specific Implementation Tasks

### Task 1: Migrate Smart Contracts

#### RannToken.sol Migration
```solidity
// This contract is ERC-20 standard, minimal changes needed
// Steps:
// 1. No Flow-specific code to replace
// 2. Update deployment script with Somnia network
// 3. Test mint/burn on Somnia testnet
// 4. Verify gas costs are acceptable
```

#### YodhaNFT.sol Migration
```solidity
// Key changes needed:
// 1. Update i_nearAiPublicKey if using different signer on Somnia
// 2. Ensure ECDSA signature verification works on Somnia
// 3. Test trait assignment with Somnia AI agents
// 4. Verify promotion logic still works

// Example change in assignTraitsAndMoves():
function assignTraitsAndMoves(
    uint16 _tokenId,
    // ... parameters
    bytes memory _signedData
) public {
    // ... existing validation

    // @migration: Verify ECDSA works identically on Somnia
    bytes32 dataHash = keccak256(abi.encodePacked(/*...*/));
    bytes32 ethSignedMessage = MessageHashUtils.toEthSignedMessageHash(dataHash);
    address recovered = ECDSA.recover(ethSignedMessage, _signedData);

    if (recovered != i_nearAiPublicKey) {
        revert YodhaNFT__InvalidSignature();
    }

    // ... rest of function
}
```

#### Kurukshetra.sol Migration (Most Complex)
```solidity
// Critical changes:
// 1. Replace all _revertibleRandom() calls with Somnia VRF
// 2. Update i_cadenceArch to i_somniaVRF
// 3. Test battle mechanics thoroughly
// 4. Optimize reward distribution (gas concern)
// 5. Verify timing works with Somnia block times

// Example implementation of reward optimization:
// Instead of looping (gas intensive):
function finishGame() public {
    // ... existing winner determination logic

    // OPTIMIZED: Record rewards instead of sending
    if (s_damageOnYodhaOne < s_damageOnYodhaTwo) {
        uint256 winnerPrice = i_rannToken.balanceOf(address(this))
                             / s_playerOneBetAddresses.length;

        // Record rewards for pull pattern
        for (uint256 i = 0; i < s_playerOneBetAddresses.length; i++) {
            s_pendingRewards[s_playerOneBetAddresses[i]] += winnerPrice;
        }

        emit RewardsRecorded(s_yodhaOneNFTId, s_playerOneBetAddresses.length, winnerPrice);
    }

    // ... rest of logic
}

// New function for claiming
function claimRewards() external nonReentrant {
    uint256 amount = s_pendingRewards[msg.sender];
    require(amount > 0, "No rewards to claim");

    s_pendingRewards[msg.sender] = 0;
    i_rannToken.transfer(msg.sender, amount);

    emit RewardsClaimed(msg.sender, amount);
}
```

### Task 2: Frontend Migration

#### Update Wallet Configuration
```typescript
// File: frontend/src/rainbowKitConfig.tsx

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { somniaTestnet } from './config'; // Custom chain config

export const config = getDefaultConfig({
  appName: 'RANN - AI Battle Arena',
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID!,
  chains: [somniaTestnet], // Changed from flowTestnet
  ssr: true,
});
```

#### Update Contract Constants
```typescript
// File: frontend/src/constants.ts

/**
 * @migration All contract addresses updated for Somnia deployment
 * Deploy contracts to Somnia testnet and update these addresses
 */
export const CONTRACTS = {
  RANN_TOKEN: '0x...', // Replace with deployed address
  YODHA_NFT: '0x...', // Replace with deployed address
  KURUKSHETRA_FACTORY: '0x...', // Replace with deployed address
  BAZAAR: '0x...', // Replace with deployed address
  GURUKUL: '0x...', // Replace with deployed address
} as const;

export const CHAIN_ID = 50311; // Somnia testnet chain ID
```

#### Update API Routes
```typescript
// File: frontend/src/app/api/game-master/route.ts

import { ethers } from 'ethers';

export async function POST(req: Request) {
  // @migration: Updated RPC provider for Somnia
  const provider = new ethers.JsonRpcProvider(
    process.env.SOMNIA_TESTNET_RPC || 'https://testnet-rpc.somnia.network'
  );

  // ... rest of game master logic
}
```

### Task 3: AI Agent Migration

#### Move Chooser Agent (CRITICAL)
```typescript
// File: frontend/src/app/api/near-ai-moves/route.ts

/**
 * @migration: Migrate from NEAR AI to Somnia AI agents
 *
 * Options:
 * 1. Keep NEAR AI with cross-chain verification (faster)
 * 2. Migrate to Somnia on-chain AI (better for hackathon)
 * 3. Hybrid: critical logic on Somnia, heavy compute on NEAR
 *
 * Recommended: Option 3 for hackathon demo
 */

export async function POST(req: Request) {
  const { battleState, yodha1, yodha2, currentRound } = await req.json();

  // Option 1: Keep NEAR AI (modify minimally)
  const nearResponse = await callNearAIAgent('move_choser', {
    current_round: currentRound,
    agent_1: yodha1,
    agent_2: yodha2,
    moveset: ['strike', 'taunt', 'dodge', 'recover', 'special_move']
  });

  // Sign the response for on-chain verification
  const signature = await signWithSomniaKey(nearResponse);

  return Response.json({
    moves: nearResponse,
    signature
  });

  // TODO: Option 2 would involve calling Somnia AI infrastructure
  // Research Somnia AI agent SDK and implement if time permits
}
```

### Task 4: Deployment Scripts

```typescript
// File: script/DeploySomnia.s.sol

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script} from "forge-std/Script.sol";
import {RannToken} from "../src/RannToken.sol";
import {YodhaNFT} from "../src/Chaavani/YodhaNFT.sol";
import {KurukshetraFactory} from "../src/Kurukshetra/KurukshetraFactory.sol";
import {Bazaar} from "../src/Bazaar/Bazaar.sol";
import {Gurukul} from "../src/Gurukul/Gurukul.sol";

/**
 * @title DeploySomnia
 * @notice Deployment script for Somnia testnet
 * @dev Run with: forge script script/DeploySomnia.s.sol --rpc-url $SOMNIA_RPC --broadcast
 */
contract DeploySomnia is Script {
    // Somnia testnet configuration
    address constant DAO_ADDRESS = address(0x...); // Update
    address constant NEAR_AI_PUBLIC_KEY = address(0x...); // Update
    address constant SOMNIA_VRF = address(0x...); // Research and update

    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);

        // 1. Deploy RannToken
        RannToken rannToken = new RannToken();
        console.log("RannToken deployed at:", address(rannToken));

        // 2. Deploy YodhaNFT
        YodhaNFT yodhaNFT = new YodhaNFT(DAO_ADDRESS, NEAR_AI_PUBLIC_KEY);
        console.log("YodhaNFT deployed at:", address(yodhaNFT));

        // 3. Deploy Bazaar
        Bazaar bazaar = new Bazaar(address(yodhaNFT), address(rannToken));
        console.log("Bazaar deployed at:", address(bazaar));

        // 4. Deploy Gurukul
        uint256[] memory initialQuestions = new uint256[](10);
        for (uint256 i = 0; i < 10; i++) {
            initialQuestions[i] = 4; // 4 options per question
        }

        Gurukul gurukul = new Gurukul(
            SOMNIA_VRF,
            DAO_ADDRESS,
            address(yodhaNFT),
            10, // 10 initial questions
            NEAR_AI_PUBLIC_KEY,
            initialQuestions,
            "QmExampleIPFSHash" // Update with actual IPFS hash
        );
        console.log("Gurukul deployed at:", address(gurukul));

        // 5. Deploy KurukshetraFactory
        KurukshetraFactory factory = new KurukshetraFactory(
            50 * 10**18, // Cost to influence (50 RANN)
            75 * 10**18, // Cost to defluence (75 RANN)
            address(rannToken),
            NEAR_AI_PUBLIC_KEY,
            SOMNIA_VRF,
            address(yodhaNFT),
            100 * 10**18 // Base bet amount (100 RANN)
        );
        console.log("KurukshetraFactory deployed at:", address(factory));

        // 6. Set up cross-contract references
        yodhaNFT.setGurukul(address(gurukul));
        yodhaNFT.setKurukshetraFactory(address(factory));

        vm.stopBroadcast();

        console.log("\n=== Somnia Deployment Complete ===");
        console.log("Save these addresses to frontend/src/constants.ts");
    }
}
```

### Task 5: Testing Suite

```solidity
// File: test/SomniaIntegration.t.sol

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {Kurukshetra} from "../src/Kurukshetra/Kurukshetra.sol";
// ... other imports

/**
 * @title SomniaIntegrationTest
 * @notice Integration tests for Somnia-specific features
 */
contract SomniaIntegrationTest is Test {
    // Test VRF integration
    function testSomniaVRFRandomness() public {
        // Test that randomness is:
        // 1. Non-predictable
        // 2. Fast enough (< 3 seconds)
        // 3. Properly distributed
    }

    // Test full battle flow on Somnia
    function testCompleteBattleFlow() public {
        // 1. Initialize game
        // 2. Place bets
        // 3. Start game
        // 4. Execute 5 rounds
        // 5. Finish and distribute rewards
        // 6. Verify all state changes
    }

    // Test gas costs on Somnia
    function testGasCosts() public {
        // Compare against Flow costs
        // Ensure finishGame doesn't exceed block gas limit
    }
}
```

## Implementation Guidelines

### DO's ✅
- ✅ Read existing code before modifying
- ✅ Follow existing patterns and conventions
- ✅ Add comments for Somnia-specific changes
- ✅ Write tests for all changes
- ✅ Test on testnet before claiming completion
- ✅ Update documentation
- ✅ Commit frequently with clear messages
- ✅ Handle errors gracefully
- ✅ Consider gas optimization
- ✅ Ask for validation when uncertain

### DON'Ts ❌
- ❌ Don't change working code unnecessarily
- ❌ Don't skip testing
- ❌ Don't leave debug code/console.logs
- ❌ Don't ignore warnings
- ❌ Don't hardcode values (use constants)
- ❌ Don't deploy without validation
- ❌ Don't forget to update documentation
- ❌ Don't rush - test thoroughly
- ❌ Don't ignore gas costs
- ❌ Don't commit broken code

## When to Invoke Implementation Agent

Use implementation agent when:
- ✅ Plan is approved and ready to execute
- ✅ Bug needs fixing
- ✅ Feature needs coding
- ✅ Tests need writing
- ✅ Documentation needs updating
- ✅ Deployment scripts needed
- ✅ Configuration changes required

## Communication with Other Agents

**From Planning Agent:**
- Receives detailed implementation tasks
- Gets technical specifications
- Receives priority guidance

**To Validation Agent:**
- Submits completed code for review
- Requests security audit
- Reports implementation complete

**Back to Planning Agent:**
- Reports blockers or unknowns
- Requests clarification
- Suggests alternative approaches

## Success Criteria

Good implementation should:
- ✅ Work correctly (passes all tests)
- ✅ Follow existing patterns
- ✅ Be well documented
- ✅ Handle edge cases
- ✅ Be gas efficient
- ✅ Be maintainable
- ✅ Have good error messages
- ✅ Be deployed successfully
