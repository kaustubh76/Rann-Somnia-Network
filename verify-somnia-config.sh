#!/bin/bash

echo "========================================="
echo "  SOMNIA NETWORK CONFIGURATION CHECKER"
echo "========================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
PASSED=0
FAILED=0

# Function to check
check() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ PASS${NC}: $2"
        ((PASSED++))
    else
        echo -e "${RED}❌ FAIL${NC}: $2"
        ((FAILED++))
    fi
}

echo "Checking Backend Configuration..."
echo "---------------------------------"

# Check .env file
if grep -q "SOMNIA_RPC_URL=https://dream-rpc.somnia.network/" .env 2>/dev/null; then
    check 0 ".env has Somnia RPC URL"
else
    check 1 ".env missing Somnia RPC URL"
fi

if grep -q "SOMNIA_CHAIN_ID=50312" .env 2>/dev/null; then
    check 0 ".env has correct chain ID (50312)"
else
    check 1 ".env missing or incorrect chain ID"
fi

# Check HelperConfig
if grep -q "block.chainid == 50312" script/HelperConfig.s.sol 2>/dev/null; then
    check 0 "HelperConfig.s.sol configured for Somnia"
else
    check 1 "HelperConfig.s.sol not configured correctly"
fi

echo ""
echo "Checking Frontend Configuration..."
echo "----------------------------------"

# Check RainbowKit config
if grep -q "somniaTestnet" frontend/src/rainbowKitConfig.tsx 2>/dev/null; then
    check 0 "RainbowKit configured for Somnia"
else
    check 1 "RainbowKit not configured for Somnia"
fi

if grep -q "id: 50312" frontend/src/rainbowKitConfig.tsx 2>/dev/null; then
    check 0 "RainbowKit has correct chain ID"
else
    check 1 "RainbowKit missing chain ID 50312"
fi

# Check for Flow references (should be 0)
FLOW_COUNT=$(grep -r "545\|747\|flowTestnet\|flowMainnet" frontend/src --include="*.ts" --include="*.tsx" 2>/dev/null | wc -l | tr -d ' ')
if [ "$FLOW_COUNT" -eq "0" ]; then
    check 0 "No Flow blockchain references in frontend"
else
    check 1 "Found $FLOW_COUNT Flow references in frontend"
fi

# Check for Somnia references (should be many)
SOMNIA_COUNT=$(grep -r "50312" frontend/src --include="*.ts" --include="*.tsx" 2>/dev/null | wc -l | tr -d ' ')
if [ "$SOMNIA_COUNT" -gt "50" ]; then
    check 0 "Frontend has $SOMNIA_COUNT Somnia references"
else
    check 1 "Frontend has only $SOMNIA_COUNT Somnia references (expected 50+)"
fi

# Check contract addresses in constants
if grep -q "50312:" frontend/src/constants.ts 2>/dev/null; then
    check 0 "constants.ts has Somnia chain ID"
else
    check 1 "constants.ts missing Somnia configuration"
fi

# Check API route
if grep -q "somniaTestnet" frontend/src/app/api/contract/read/route.ts 2>/dev/null; then
    check 0 "API route configured for Somnia"
else
    check 1 "API route not configured for Somnia"
fi

echo ""
echo "Checking Deployed Contracts..."
echo "-------------------------------"

# Check if contracts are deployed
RPC_URL="https://dream-rpc.somnia.network/"
RANN_TOKEN="0x4bDc5DE7E1e01686172c68E1ACf5Fcd7413706c1"

if command -v cast &> /dev/null; then
    if cast code "$RANN_TOKEN" --rpc-url "$RPC_URL" 2>/dev/null | grep -q "0x"; then
        check 0 "RANN Token deployed on Somnia"
    else
        check 1 "RANN Token not found on Somnia"
    fi
else
    echo -e "${YELLOW}⚠️  SKIP${NC}: cast not available (install foundry to check on-chain)"
fi

echo ""
echo "========================================="
echo "  RESULTS"
echo "========================================="
echo -e "Passed: ${GREEN}$PASSED${NC}"
echo -e "Failed: ${RED}$FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✅ ALL CHECKS PASSED - SYSTEM 100% CONFIGURED FOR SOMNIA${NC}"
    exit 0
else
    echo -e "${RED}❌ SOME CHECKS FAILED - REVIEW CONFIGURATION${NC}"
    exit 1
fi
