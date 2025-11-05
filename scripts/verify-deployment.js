/**
 * Quick deployment verification script
 * Checks all contract addresses are valid and responding
 */

const { ethers } = require('ethers');

const SOMNIA_RPC = 'https://dream-rpc.somnia.network/';
const CHAIN_ID = 50312;

const CONTRACTS = {
  RannToken: '0x4bDc5DE7E1e01686172c68E1ACf5Fcd7413706c1',
  YodhaNFT: '0xd5D942cc550DC4f7885B5dc873ADB839Bfc203bF',
  KurukshetraFactory: '0x5c6E63E3681D4EB7dEeaA0B4e6C552C636d28263',
  Gurukul: '0x85Dd27a056dfF64B9d8fA6cf541c24F48049Afac',
  Bazaar: '0x1dA16f87eAA39c17786cFACFA5458d0bc1B90a84'
};

const ABIS = {
  RannToken: ['function name() view returns (string)', 'function symbol() view returns (string)'],
  YodhaNFT: ['function name() view returns (string)', 'function s_tokenCounter() view returns (uint256)'],
  KurukshetraFactory: ['function getArenas() view returns (address[])'],
  Gurukul: ['function getNumberOfQuestions() view returns (uint256)'],
  Bazaar: ['function i_rannToken() view returns (address)']
};

async function main() {
  console.log('🔍 Verifying RANN Deployment on Somnia Testnet\n');
  console.log('═══════════════════════════════════════════════════════════');

  const provider = new ethers.JsonRpcProvider(SOMNIA_RPC);

  // Check network
  const network = await provider.getNetwork();
  console.log(`\n📡 Network Info:`);
  console.log(`   Chain ID: ${network.chainId}`);
  console.log(`   RPC: ${SOMNIA_RPC}`);

  if (Number(network.chainId) !== CHAIN_ID) {
    console.log(`   ⚠️  Warning: Expected chain ID ${CHAIN_ID}, got ${network.chainId}`);
  } else {
    console.log(`   ✅ Correct chain ID`);
  }

  // Check block number
  const blockNumber = await provider.getBlockNumber();
  console.log(`   Current Block: ${blockNumber}`);
  console.log(`   ✅ RPC responding\n`);

  console.log('═══════════════════════════════════════════════════════════');
  console.log('\n📋 Contract Verification:\n');

  let allValid = true;

  for (const [name, address] of Object.entries(CONTRACTS)) {
    console.log(`🔹 ${name}`);
    console.log(`   Address: ${address}`);

    try {
      // Check if contract has code
      const code = await provider.getCode(address);
      if (code === '0x') {
        console.log(`   ❌ No code at address - NOT DEPLOYED`);
        allValid = false;
        continue;
      }
      console.log(`   ✅ Contract code found (${code.length} bytes)`);

      // Try to call a view function
      const contract = new ethers.Contract(address, ABIS[name], provider);

      if (name === 'RannToken') {
        const tokenName = await contract.name();
        const symbol = await contract.symbol();
        console.log(`   Token: ${tokenName} (${symbol})`);
      } else if (name === 'YodhaNFT') {
        const nftName = await contract.name();
        const counter = await contract.s_tokenCounter();
        console.log(`   NFT: ${nftName}`);
        console.log(`   NFTs Minted: ${counter}`);
      } else if (name === 'KurukshetraFactory') {
        const arenas = await contract.getArenas();
        console.log(`   Arenas: ${arenas.length}`);
        arenas.forEach((arena, i) => {
          console.log(`      ${i + 1}. ${arena}`);
        });
      } else if (name === 'Gurukul') {
        const questions = await contract.getNumberOfQuestions();
        console.log(`   Questions: ${questions}`);
      } else if (name === 'Bazaar') {
        const rannToken = await contract.i_rannToken();
        console.log(`   RANN Token: ${rannToken}`);
      }

      console.log(`   ✅ Contract is functional\n`);

    } catch (error) {
      console.log(`   ❌ Error: ${error.message}`);
      allValid = false;
      console.log();
    }
  }

  console.log('═══════════════════════════════════════════════════════════');

  if (allValid) {
    console.log('\n✅ ALL CONTRACTS VERIFIED AND FUNCTIONAL!\n');
    console.log('🎉 Your deployment is ready for the hackathon submission!\n');
    console.log('Next steps:');
    console.log('  1. Create demo video');
    console.log('  2. Fill out submission form');
    console.log('  3. Submit to hackathon\n');
  } else {
    console.log('\n⚠️  SOME CONTRACTS HAVE ISSUES\n');
    console.log('Please check the errors above and redeploy if necessary.\n');
  }

  console.log('═══════════════════════════════════════════════════════════\n');
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('\n❌ Verification failed:', error);
    process.exit(1);
  });
