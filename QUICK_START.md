# 🚀 Quick Start - Get Coding NOW!

**You've done the research and planning. Time to BUILD!**

---

## ⚡ Immediate Next Steps (Next 30 Minutes)

### Step 1: Get Testnet Tokens (5 minutes)

```bash
# 1. Join Telegram
open "https://t.me/+XHq0F0JXMyhmMzM0"

# 2. In the chat, post:
"Hello! Participating in the Somnia AI Hackathon.
 Need testnet STT tokens for smart contract deployment.
 Address: YOUR_ADDRESS_HERE"

# 3. Alternative: Use web faucet
open "https://testnet.somnia.network/"
```

---

### Step 2: Configure Environment (5 minutes)

```bash
# Create .env file in project root
cat > .env << 'EOF'
# Somnia Testnet Configuration
SOMNIA_RPC_URL=https://dream-rpc.somnia.network/
SOMNIA_CHAIN_ID=50312
SOMNIA_EXPLORER=https://shannon-explorer.somnia.network/

# VRF Contracts (Testnet)
SOMNIA_VRF_WRAPPER=0x763cC914d5CA79B04dC4787aC14CcAd780a16BD2
SOMNIA_LINK_TOKEN=0x30C75a2badF9b12733e831fcb5315C8f54e96f6d

# Your Deployment Key (REPLACE THIS!)
PRIVATE_KEY=your_private_key_here

# Etherscan-style verification (if available)
ETHERSCAN_API_KEY=your_key_or_blank

# Existing keys (keep these)
NEAR_AGENT_PRIVATE_KEY=your_existing_key
PINATA_JWT=your_existing_jwt
NEXT_PUBLIC_AUTH_KEY=your_existing_auth
EOF

# Load environment
source .env
```

---

### Step 3: Test Connection (5 minutes)

```bash
# Check your balance
cast balance $YOUR_ADDRESS --rpc-url $SOMNIA_RPC_URL

# Check current block
cast block-number --rpc-url $SOMNIA_RPC_URL

# Test gas price
cast gas-price --rpc-url $SOMNIA_RPC_URL
```

---

### Step 4: Deploy First Contract (10 minutes)

```bash
# Build all contracts
forge build

# Deploy RannToken (simplest contract)
forge create src/RannToken.sol:RannToken \
  --rpc-url $SOMNIA_RPC_URL \
  --private-key $PRIVATE_KEY \
  --legacy

# Save the deployed address!
# Example output:
# Deployed to: 0x1234567890abcdef...
```

---

### Step 5: Verify It Works (5 minutes)

```bash
# Set the deployed address
RANN_TOKEN=0xYOUR_DEPLOYED_ADDRESS

# Test minting (send 0.1 STT, get 0.1 RANN)
cast send $RANN_TOKEN \
  "mint(uint256)" \
  100000000000000000 \
  --value 0.1ether \
  --rpc-url $SOMNIA_RPC_URL \
  --private-key $PRIVATE_KEY \
  --legacy

# Check your RANN balance
cast call $RANN_TOKEN \
  "balanceOf(address)" \
  $YOUR_ADDRESS \
  --rpc-url $SOMNIA_RPC_URL

# View on explorer
open "https://shannon-explorer.somnia.network/address/$RANN_TOKEN"
```

---

## ✅ Checklist: You're Ready When...

- [x] Research complete (SOMNIA_RESEARCH.md read)
- [ ] Testnet tokens received (check balance)
- [ ] .env configured
- [ ] RannToken deployed to Somnia
- [ ] RannToken verified working
- [ ] Address saved in MIGRATION.md

---

## 📋 What's Next (Today)

### Remaining Today (4-6 hours)

1. **Deploy YodhaNFT** (1-2 hours)
   ```bash
   # You'll need DAO address and AI signer
   forge create src/Chaavani/YodhaNFT.sol:YodhaNFT \
     --constructor-args $DAO_ADDRESS $AI_SIGNER \
     --rpc-url $SOMNIA_RPC_URL \
     --private-key $PRIVATE_KEY \
     --legacy
   ```

2. **Deploy Bazaar** (1 hour)
   ```bash
   forge create src/Bazaar/Bazaar.sol:Bazaar \
     --constructor-args $YODHA_NFT $RANN_TOKEN \
     --rpc-url $SOMNIA_RPC_URL \
     --private-key $PRIVATE_KEY \
     --legacy
   ```

3. **Test Basic Flows** (2 hours)
   - Mint NFT
   - List on Bazaar
   - Buy with RANN tokens

4. **Update Documentation** (30 min)
   - Add deployed addresses to MIGRATION.md
   - Note any issues found
   - Plan tomorrow

---

## 🎯 This Week's Goals

### By End of Week (Day 5):
- [ ] RannToken deployed ✅
- [ ] YodhaNFT deployed
- [ ] Bazaar deployed
- [ ] VRF prototype created
- [ ] VRF tested and working
- [ ] Documentation updated

---

## 🔥 Pro Tips

### Deploy Faster
```bash
# Create a deploy script
cat > deploy.sh << 'EOF'
#!/bin/bash
source .env

echo "Deploying to Somnia..."
forge script script/DeploySomnia.s.sol:DeploySomnia \
  --rpc-url $SOMNIA_RPC_URL \
  --broadcast \
  --legacy \
  -vvvv
EOF

chmod +x deploy.sh
./deploy.sh
```

### Track Addresses
```bash
# Create addresses.json
cat > deployed-addresses.json << 'EOF'
{
  "network": "somnia-testnet",
  "chainId": 50312,
  "contracts": {
    "RannToken": "0x...",
    "YodhaNFT": "0x...",
    "Bazaar": "0x...",
    "Gurukul": "0x...",
    "KurukshetraFactory": "0x..."
  },
  "deployedAt": "2025-10-10"
}
EOF
```

### Use Cast for Everything
```bash
# Call any function
cast call $CONTRACT "functionName(args)" --rpc-url $SOMNIA_RPC_URL

# Send transaction
cast send $CONTRACT "functionName(args)" value --rpc-url $SOMNIA_RPC_URL --private-key $PRIVATE_KEY

# Get ABI
forge inspect src/Contract.sol:Contract abi

# Decode transaction
cast tx $TX_HASH --rpc-url $SOMNIA_RPC_URL
```

---

## 🆘 Troubleshooting

### "Insufficient funds"
```bash
# Request more from faucet or Telegram
# Check balance first:
cast balance $YOUR_ADDRESS --rpc-url $SOMNIA_RPC_URL
```

### "Nonce too low"
```bash
# Reset nonce
cast nonce $YOUR_ADDRESS --rpc-url $SOMNIA_RPC_URL
```

### "Transaction failed"
```bash
# Get detailed error
cast tx $TX_HASH --rpc-url $SOMNIA_RPC_URL
# Add --legacy flag to sends
```

### "Contract not found"
```bash
# Check if it's deployed
cast code $CONTRACT --rpc-url $SOMNIA_RPC_URL
# Should return bytecode, not 0x
```

---

## 📚 Key Files Reference

| File | Purpose |
|------|---------|
| `SOMNIA_RESEARCH.md` | All Somnia tech details |
| `MIGRATION_PLAN.md` | Day-by-day plan |
| `MIGRATION.md` | Step-by-step guide |
| `.env` | Configuration |
| `deployed-addresses.json` | Track deployments |

---

## 🎮 Commands Cheat Sheet

```bash
# Build
forge build

# Test
forge test
forge test --match-test testName -vvv

# Deploy
forge create src/Contract.sol:Contract --rpc-url $SOMNIA_RPC_URL --private-key $PRIVATE_KEY --legacy

# Verify (if supported)
forge verify-contract $ADDRESS src/Contract.sol:Contract --chain-id 50312

# Call (read)
cast call $CONTRACT "function()" --rpc-url $SOMNIA_RPC_URL

# Send (write)
cast send $CONTRACT "function()" --rpc-url $SOMNIA_RPC_URL --private-key $PRIVATE_KEY --legacy

# Balance
cast balance $ADDRESS --rpc-url $SOMNIA_RPC_URL

# Block
cast block latest --rpc-url $SOMNIA_RPC_URL

# Gas
cast gas-price --rpc-url $SOMNIA_RPC_URL
```

---

## ⏱️ Time Tracking

Start your timer:

```bash
echo "RANN Migration Day 1 - $(date)" >> time-log.txt
```

Log your progress:
```bash
# Every hour, note what you did
echo "Hour 1: Deployed RannToken" >> time-log.txt
echo "Hour 2: Deployed YodhaNFT" >> time-log.txt
```

---

## 🎊 Celebrate Small Wins!

✅ First contract deployed? **AWESOME!**
✅ First transaction successful? **GREAT JOB!**
✅ VRF working? **AMAZING!**

Keep the momentum going! 🚀

---

**NOW GO BUILD!** ⚡💻🔥

*Type your first command and watch the magic happen!*
