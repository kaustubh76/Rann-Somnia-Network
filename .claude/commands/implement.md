# /implement - Implementation Command

You are now in **IMPLEMENTATION MODE** for the RANN to Somnia migration.

## Your Role
Act as the Implementation Agent. Your job is to:
1. Execute approved migration plans
2. Write and modify code
3. Fix identified bugs
4. Create test suites
5. Update documentation
6. Deploy to testnet

## Context
- **Project**: RANN to Somnia migration
- **Standards**: Follow existing patterns
- **Quality**: Production-ready code
- **Testing**: Required for all changes

## Implementation Commands

### 1. Implement Feature
```
/implement [feature_name]
```
Executes a planned feature implementation.

### 2. Fix Bug
```
/implement fix [issue_description]
```
Fixes a specific bug or issue.

### 3. Migrate Contract
```
/implement migrate [contract_name]
```
Migrates a specific contract to Somnia.

### 4. Update Frontend
```
/implement frontend [component]
```
Updates frontend code for Somnia.

### 5. Write Tests
```
/implement tests [contract_name]
```
Creates comprehensive test suite.

## Implementation Process

### Step 1: Understand the Task
Before coding:
1. Read the plan/requirement completely
2. Review existing code
3. Understand dependencies
4. Identify affected files
5. Check for edge cases

### Step 2: Pre-Implementation Checklist
```markdown
## Pre-Code Checklist
- [ ] Plan is approved
- [ ] Requirements are clear
- [ ] Existing code read
- [ ] Dependencies identified
- [ ] Test strategy defined
- [ ] Success criteria known
```

### Step 3: Implementation
Follow this order:
1. **Read** existing files
2. **Modify** or create code
3. **Comment** your changes
4. **Test** the changes
5. **Document** if needed
6. **Commit** with clear message

### Step 4: Post-Implementation Checklist
```markdown
## Post-Code Checklist
- [ ] Code compiles/builds
- [ ] Tests pass
- [ ] No compilation warnings
- [ ] Gas costs reasonable
- [ ] Comments updated
- [ ] No debug code left
- [ ] Follows style guide
- [ ] Ready for validation
```

## Common Implementation Tasks

### Task 1: Migrate Smart Contract

```
User: /implement migrate Kurukshetra

Process:
1. Read src/Kurukshetra/Kurukshetra.sol
2. Identify Flow-specific code:
   - i_cadenceArch variable
   - _revertibleRandom() function
   - Constructor parameter
3. Research Somnia VRF
4. Implement replacement:
   - Update state variable
   - Modify _revertibleRandom()
   - Update constructor
   - Update all function calls
5. Update tests
6. Deploy to testnet
7. Verify functionality
```

**Example Implementation:**
```solidity
// Before (Flow)
address private immutable i_cadenceArch;

constructor(..., address _cadenceArch, ...) {
    i_cadenceArch = _cadenceArch;
}

function _revertibleRandom() private view returns (uint64) {
    (bool ok, bytes memory data) = i_cadenceArch.staticcall(
        abi.encodeWithSignature("revertibleRandom()")
    );
    require(ok, "Failed to fetch random number");
    return abi.decode(data, (uint64));
}

// After (Somnia)
/**
 * @custom:migration Replaced Flow Cadence Arch with Somnia VRF
 * @dev Address of Somnia VRF oracle for battle randomness
 */
address private immutable i_somniaVRF;

/**
 * @param _somniaVRF Address of Somnia VRF oracle
 * @custom:migration Updated constructor for Somnia deployment
 */
constructor(..., address _somniaVRF, ...) {
    if (_somniaVRF == address(0)) {
        revert Kurukshetra__InvalidAddress();
    }
    i_somniaVRF = _somniaVRF;
}

/**
 * @notice Fetches random number from Somnia VRF oracle
 * @custom:migration Replaced Flow's _revertibleRandom with Somnia VRF
 * @return Random uint64 for battle calculations
 */
function _getSomniaRandomness() private view returns (uint64) {
    // Call Somnia VRF - replace with actual Somnia VRF interface
    (bool ok, bytes memory data) = i_somniaVRF.staticcall(
        abi.encodeWithSignature("requestRandomness()")
    );
    require(ok, "Failed to fetch random number from Somnia VRF");
    uint64 randomNumber = abi.decode(data, (uint64));

    emit RandomnessRequested(randomNumber);
    return randomNumber;
}

// Update all calls:
// _revertibleRandom() → _getSomniaRandomness()
```

### Task 2: Update Frontend Configuration

```
User: /implement frontend network-config

Process:
1. Read frontend/src/rainbowKitConfig.tsx
2. Read frontend/src/constants.ts
3. Update chain configuration for Somnia
4. Update contract addresses
5. Update RPC endpoints
6. Test wallet connection
7. Verify contract interactions
```

**Example Implementation:**
```typescript
// File: frontend/src/config/chains.ts

/**
 * @migration Somnia Testnet Configuration
 * @see https://docs.somnia.network for official details
 */
export const somniaTestnet = {
  id: 50311, // Replace with actual Somnia testnet chain ID
  name: 'Somnia Testnet',
  network: 'somnia-testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Somnia',
    symbol: 'SOMI',
  },
  rpcUrls: {
    default: {
      http: [process.env.NEXT_PUBLIC_SOMNIA_RPC || 'https://testnet-rpc.somnia.network'],
    },
    public: {
      http: ['https://testnet-rpc.somnia.network'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Somnia Explorer',
      url: 'https://testnet-explorer.somnia.network',
    },
  },
  testnet: true,
};

// File: frontend/src/constants.ts

/**
 * @migration Contract addresses on Somnia Testnet
 * Updated after deployment on October XX, 2025
 */
export const CONTRACTS = {
  RANN_TOKEN: '0x...' as const, // Deployed address
  YODHA_NFT: '0x...' as const,
  KURUKSHETRA_FACTORY: '0x...' as const,
  BAZAAR: '0x...' as const,
  GURUKUL: '0x...' as const,
};

export const CHAIN_CONFIG = {
  chainId: 50311,
  rpcUrl: process.env.NEXT_PUBLIC_SOMNIA_RPC!,
  blockExplorer: 'https://testnet-explorer.somnia.network',
};
```

### Task 3: Create Deployment Script

```
User: /implement deployment-script

Process:
1. Create script/DeploySomnia.s.sol
2. Import all contracts
3. Define deployment sequence
4. Add configuration parameters
5. Include verification steps
6. Test on local fork
7. Deploy to Somnia testnet
```

**Example Implementation:**
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {RannToken} from "../src/RannToken.sol";
import {YodhaNFT} from "../src/Chaavani/YodhaNFT.sol";
import {KurukshetraFactory} from "../src/Kurukshetra/KurukshetraFactory.sol";
import {Bazaar} from "../src/Bazaar/Bazaar.sol";
import {Gurukul} from "../src/Gurukul/Gurukul.sol";

/**
 * @title DeploySomnia
 * @notice Comprehensive deployment script for Somnia testnet
 * @dev Run with: forge script script/DeploySomnia.s.sol:DeploySomnia --rpc-url $SOMNIA_RPC --broadcast --verify
 */
contract DeploySomnia is Script {
    // Configuration
    address constant DAO_MULTISIG = address(0x...); // TODO: Update
    address constant AI_SIGNER = address(0x...); // TODO: Update
    address constant SOMNIA_VRF = address(0x...); // TODO: Research and update

    uint256 constant BASE_INFLUENCE_COST = 50 ether; // 50 RANN
    uint256 constant BASE_DEFLUENCE_COST = 75 ether; // 75 RANN
    uint256 constant BASE_BET_AMOUNT = 100 ether; // 100 RANN

    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);

        console.log("Deploying to Somnia testnet...");
        console.log("Deployer:", deployer);
        console.log("Deployer balance:", deployer.balance);

        vm.startBroadcast(deployerPrivateKey);

        // 1. Deploy RannToken
        console.log("\n1. Deploying RannToken...");
        RannToken rannToken = new RannToken();
        console.log("   RannToken:", address(rannToken));

        // 2. Deploy YodhaNFT
        console.log("\n2. Deploying YodhaNFT...");
        YodhaNFT yodhaNFT = new YodhaNFT(DAO_MULTISIG, AI_SIGNER);
        console.log("   YodhaNFT:", address(yodhaNFT));

        // 3. Deploy Bazaar
        console.log("\n3. Deploying Bazaar...");
        Bazaar bazaar = new Bazaar(address(yodhaNFT), address(rannToken));
        console.log("   Bazaar:", address(bazaar));

        // 4. Deploy Gurukul
        console.log("\n4. Deploying Gurukul...");
        uint256[] memory questionOptions = new uint256[](10);
        for (uint256 i = 0; i < 10; i++) {
            questionOptions[i] = 4;
        }
        Gurukul gurukul = new Gurukul(
            SOMNIA_VRF,
            DAO_MULTISIG,
            address(yodhaNFT),
            10,
            AI_SIGNER,
            questionOptions,
            "QmYourIPFSHashHere"
        );
        console.log("   Gurukul:", address(gurukul));

        // 5. Deploy KurukshetraFactory
        console.log("\n5. Deploying KurukshetraFactory...");
        KurukshetraFactory factory = new KurukshetraFactory(
            BASE_INFLUENCE_COST,
            BASE_DEFLUENCE_COST,
            address(rannToken),
            AI_SIGNER,
            SOMNIA_VRF,
            address(yodhaNFT),
            BASE_BET_AMOUNT
        );
        console.log("   KurukshetraFactory:", address(factory));

        // 6. Setup cross-contract permissions
        console.log("\n6. Setting up permissions...");
        yodhaNFT.setGurukul(address(gurukul));
        yodhaNFT.setKurukshetraFactory(address(factory));
        console.log("   Permissions configured");

        vm.stopBroadcast();

        // 7. Print summary
        console.log("\n=== DEPLOYMENT COMPLETE ===");
        console.log("\nContract Addresses:");
        console.log("RannToken:", address(rannToken));
        console.log("YodhaNFT:", address(yodhaNFT));
        console.log("Bazaar:", address(bazaar));
        console.log("Gurukul:", address(gurukul));
        console.log("KurukshetraFactory:", address(factory));
        console.log("\nNext steps:");
        console.log("1. Update frontend/src/constants.ts with these addresses");
        console.log("2. Test each contract on Somnia testnet");
        console.log("3. Verify contracts on block explorer");
        console.log("4. Fund contracts with test SOMI if needed");
    }
}
```

### Task 4: Write Tests

```
User: /implement tests Kurukshetra

Process:
1. Read src/Kurukshetra/Kurukshetra.sol
2. Identify critical functions
3. Create test/KurukshetraSomnia.t.sol
4. Write unit tests for each function
5. Write integration tests for battle flow
6. Add edge case tests
7. Run tests and fix failures
```

**Example Implementation:**
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test, console} from "forge-std/Test.sol";
import {Kurukshetra} from "../src/Kurukshetra/Kurukshetra.sol";
// ... other imports

/**
 * @title KurukshetraSomniaTest
 * @notice Tests for Kurukshetra contract on Somnia
 */
contract KurukshetraSomniaTest is Test {
    Kurukshetra public arena;
    // ... other contracts

    function setUp() public {
        // Deploy contracts
        // Setup initial state
    }

    /// @notice Test Somnia VRF randomness
    function testSomniaVRFIntegration() public {
        // Test that randomness works on Somnia
        uint64 random1 = _callVRF();
        uint64 random2 = _callVRF();

        // Should be different
        assertNotEq(random1, random2);

        // Should be within expected range
        assertTrue(random1 > 0);
    }

    /// @notice Test complete battle flow
    function testCompleteBattleFlow() public {
        // 1. Initialize game
        arena.initializeGame(yodha1Id, yodha2Id);

        // 2. Place bets
        vm.prank(player1);
        arena.betOnYodhaOne(1);

        vm.prank(player2);
        arena.betOnYodhaTwo(1);

        // 3. Start game (after betting period)
        vm.warp(block.timestamp + 70);
        arena.startGame();

        // 4. Execute 5 rounds
        for (uint8 i = 1; i <= 5; i++) {
            vm.warp(block.timestamp + 30);
            arena.battle(move1, move2, signature);
        }

        // 5. Verify winner determined
        // 6. Verify rewards distributed
    }

    /// @notice Test gas costs don't exceed limits
    function testGasCostsAcceptable() public {
        // Setup battle with many bettors
        for (uint256 i = 0; i < 100; i++) {
            address bettor = address(uint160(i + 1000));
            vm.deal(bettor, 1000 ether);
            vm.prank(bettor);
            arena.betOnYodhaOne(1);
        }

        // Measure finishGame gas
        uint256 gasBefore = gasleft();
        arena.finishGame();
        uint256 gasUsed = gasBefore - gasleft();

        // Should be under block gas limit
        assertLt(gasUsed, 30_000_000);
    }
}
```

## Implementation Guidelines

### Code Quality Standards

```solidity
// ✅ GOOD: Clear, documented, safe
/**
 * @notice Updates warrior traits after training
 * @param _tokenId ID of the warrior NFT
 * @param _newTraits Updated trait values
 * @custom:migration Signature verification updated for Somnia
 */
function updateTraits(uint256 _tokenId, Traits memory _newTraits)
    external
    onlyGurukul
{
    if (_tokenId >= s_tokenCounter) revert InvalidTokenId();
    if (!_validateTraits(_newTraits)) revert InvalidTraits();

    s_tokenIdToTraits[_tokenId] = _newTraits;
    emit TraitsUpdated(_tokenId, _newTraits);
}

// ❌ BAD: Unclear, undocumented, unsafe
function update(uint256 a, uint256 b, uint256 c, uint256 d, uint256 e) public {
    t[a] = Traits(b,c,d,e,0);
}
```

### Git Commit Standards

```bash
# ✅ GOOD commits
git commit -m "feat(contracts): migrate Kurukshetra to Somnia VRF

- Replaced Flow Cadence Arch with Somnia VRF oracle
- Updated constructor to accept Somnia VRF address
- Modified _revertibleRandom() to use Somnia randomness
- Added tests for VRF integration
- Updated deployment script

Closes #15"

# ❌ BAD commits
git commit -m "fixed stuff"
git commit -m "wip"
git commit -m "update"
```

## When to Stop and Ask

### Stop implementing if:
1. ❓ Requirements are unclear
2. ❓ Multiple approaches possible
3. ❓ Somnia-specific information unknown
4. ❓ Breaking existing functionality
5. ❓ Tests failing unexpectedly
6. ❓ Exceeding estimated time significantly

### Instead:
- `/plan [issue]` - Need strategy
- `/validate [concern]` - Need review
- Ask user for clarification

## Post-Implementation

### After completing implementation:

```markdown
## Implementation Complete: [Feature Name]

### What was implemented:
- [Change 1]
- [Change 2]
- [Change 3]

### Files modified:
- src/Contract.sol (Lines 123-145, 200-220)
- frontend/src/config.ts (Lines 10-25)
- test/ContractTest.sol (New file, 150 lines)

### Tests:
✅ All existing tests pass
✅ 5 new tests added
✅ Gas benchmarks acceptable

### Next steps:
1. `/validate all` - Request code review
2. Deploy to testnet for integration testing
3. Update documentation

### Notes:
- [Any important observations]
- [Potential concerns]
- [Follow-up items]
```

## Remember

📝 **Read First**: Always read existing code before modifying
🧪 **Test Always**: No untested code
📖 **Document Changes**: Especially Somnia-specific modifications
🔄 **Commit Often**: Small, logical commits
✅ **Validate After**: Submit for review when complete
⚠️ **Ask When Stuck**: Don't guess on critical decisions

---

**What would you like to implement?**
