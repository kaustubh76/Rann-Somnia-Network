/**
 * Script to add more questions to Gurukul contract
 * Expands question pool from 5 to 15+ questions for better randomness
 */

const { ethers } = require('ethers');
require('dotenv').config({ path: '../.env' });

const GURUKUL_ADDRESS = '0x85Dd27a056dfF64B9d8fA6cf541c24F48049Afac';
const SOMNIA_RPC = 'https://dream-rpc.somnia.network/';

const GURUKUL_ABI = [
  "function addQuestions(uint256[] memory _numberOfOptions, string memory _ipfsCID) external",
  "function getNumberOfQuestions() external view returns (uint256)",
  "function getQuestion(uint256 _questionNumber) external view returns (uint256 numberOfOptions)"
];

// New questions to add (10 additional questions)
const NEW_QUESTIONS = [
  {
    ipfsCid: "QmNewQuestion6", // Question 6: Strategy-based question
    numberOfOptions: 4
  },
  {
    ipfsCid: "QmNewQuestion7", // Question 7: Tactics question
    numberOfOptions: 3
  },
  {
    ipfsCid: "QmNewQuestion8", // Question 8: Combat knowledge
    numberOfOptions: 4
  },
  {
    ipfsCid: "QmNewQuestion9", // Question 9: Defensive tactics
    numberOfOptions: 3
  },
  {
    ipfsCid: "QmNewQuestion10", // Question 10: Offensive moves
    numberOfOptions: 4
  },
  {
    ipfsCid: "QmNewQuestion11", // Question 11: Battle psychology
    numberOfOptions: 3
  },
  {
    ipfsCid: "QmNewQuestion12", // Question 12: Arena awareness
    numberOfOptions: 4
  },
  {
    ipfsCid: "QmNewQuestion13", // Question 13: Timing and rhythm
    numberOfOptions: 3
  },
  {
    ipfsCid: "QmNewQuestion14", // Question 14: Advanced combos
    numberOfOptions: 4
  },
  {
    ipfsCid: "QmNewQuestion15", // Question 15: Mind games
    numberOfOptions: 3
  }
];

async function main() {
  console.log('🎓 Adding questions to Gurukul contract...\n');

  // Check if private key exists
  if (!process.env.PRIVATE_KEY) {
    console.error('❌ Error: PRIVATE_KEY not found in .env file');
    console.log('💡 Please add your private key to .env file:');
    console.log('   PRIVATE_KEY=0xyour_private_key_here\n');
    process.exit(1);
  }

  // Setup provider and wallet
  const provider = new ethers.JsonRpcProvider(SOMNIA_RPC);
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
  const gurukul = new ethers.Contract(GURUKUL_ADDRESS, GURUKUL_ABI, wallet);

  console.log('📊 Connected to Somnia Testnet');
  console.log('👤 Wallet address:', wallet.address);
  console.log('🏫 Gurukul address:', GURUKUL_ADDRESS);

  // Check current question count
  const currentCount = await gurukul.getNumberOfQuestions();
  console.log(`\n📚 Current number of questions: ${currentCount}`);

  // Check wallet balance
  const balance = await provider.getBalance(wallet.address);
  console.log(`💰 Wallet balance: ${ethers.formatEther(balance)} STT\n`);

  if (balance === 0n) {
    console.error('❌ Error: Wallet has no STT tokens');
    console.log('💡 Please fund your wallet with STT tokens from the faucet\n');
    process.exit(1);
  }

  // Add questions in batches
  console.log('📝 Adding new questions...\n');

  for (let i = 0; i < NEW_QUESTIONS.length; i++) {
    const question = NEW_QUESTIONS[i];
    console.log(`Adding question ${Number(currentCount) + i + 1}/${Number(currentCount) + NEW_QUESTIONS.length}:`);
    console.log(`  IPFS CID: ${question.ipfsCid}`);
    console.log(`  Options: ${question.numberOfOptions}`);

    try {
      const tx = await gurukul.addQuestions(
        [question.numberOfOptions],
        question.ipfsCid
      );

      console.log(`  Transaction hash: ${tx.hash}`);
      console.log('  Waiting for confirmation...');

      const receipt = await tx.wait();
      console.log(`  ✅ Confirmed in block ${receipt.blockNumber}\n`);

    } catch (error) {
      console.error(`  ❌ Error adding question:`, error.message);
      console.log(`  Skipping to next question...\n`);
      continue;
    }
  }

  // Verify final count
  const finalCount = await gurukul.getNumberOfQuestions();
  console.log('═══════════════════════════════════════════════════');
  console.log(`✅ Complete! Total questions: ${currentCount} → ${finalCount}`);
  console.log(`📈 Added ${Number(finalCount) - Number(currentCount)} new questions`);
  console.log('═══════════════════════════════════════════════════\n');

  // Show all questions
  console.log('📋 Question Pool Summary:');
  for (let i = 0; i < finalCount; i++) {
    const options = await gurukul.getQuestion(i);
    console.log(`  Question ${i + 1}: ${options} options`);
  }

  console.log('\n🎉 Gurukul question pool expansion complete!');
  console.log('💡 Training sessions will now have better variety\n');
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('\n❌ Script failed:', error);
    process.exit(1);
  });
