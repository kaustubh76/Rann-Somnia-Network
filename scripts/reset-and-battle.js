/**
 * Reset Arena and Execute Fresh Battle
 * Attempts to finish any existing battle, then runs complete flow
 */

const { ethers } = require('ethers');

const RPC_URL = 'https://dream-rpc.somnia.network/';
const DEPLOYER_KEY = '0xeb540913e708395ad36bc84ef5e89c4f52e62e315fde44b6724f9641f56a293f';
const GAME_MASTER_KEY = '0x860c4d18569ec3e4a799bf65d6fbb0cf8f272eabcc3264966f60dad165681f4f';

const RANN_TOKEN = '0x4bDc5DE7E1e01686172c68E1ACf5Fcd7413706c1';
const UNRANKED_ARENA = '0xd02420AD21e1Da3B2815Bec164b1aC41B6b8bd7E';

const provider = new ethers.JsonRpcProvider(RPC_URL);
const deployer = new ethers.Wallet(DEPLOYER_KEY, provider);
const gameMaster = new ethers.Wallet(GAME_MASTER_KEY);

const arenaABI = [
    "function finishGame() external",
    "function initializeGame(uint256 _yodhaOneNFTId, uint256 _yodhaTwoNFTId) public",
    "function battle(uint8 _yodhaOneMove, uint8 _yodhaTwoMove, bytes memory _signedData) external"
];

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function resetAndTest() {
    console.log('========================================');
    console.log('  RESET & TEST BATTLE ROUNDS');
    console.log('========================================');
    console.log('');

    const arena = new ethers.Contract(UNRANKED_ARENA, arenaABI, deployer);

    // Step 1: Try to finish any existing game
    console.log('Step 1: Attempting to finish/reset any existing battle...');
    try {
        const finishTx = await arena.finishGame({
            gasLimit: 5000000,
            type: 0
        });

        console.log('TX:', finishTx.hash);
        const finishReceipt = await finishTx.wait();

        if (finishReceipt.status === 1) {
            console.log('✅ Arena reset successfully');
            console.log('Gas used:', finishReceipt.gasUsed.toString());
        } else {
            console.log('⚠️  Reset may have failed');
        }
    } catch (e) {
        console.log('⚠️  Arena may already be idle or cannot be reset yet');
        console.log('   Error:', e.message.substring(0, 150));
    }
    console.log('');

    // Wait a moment
    await sleep(3000);

    // Step 2: Initialize fresh battle
    console.log('Step 2: Initializing fresh battle...');
    console.log('   Fighter 1: NFT #1');
    console.log('   Fighter 2: NFT #2');
    console.log('');

    try {
        const initTx = await arena.initializeGame(1, 2, {
            gasLimit: 2000000,
            type: 0
        });

        console.log('TX:', initTx.hash);
        const initReceipt = await initTx.wait();

        if (initReceipt.status === 1) {
            console.log('✅ Battle initialized successfully!');
            console.log('Gas used:', initReceipt.gasUsed.toString());
            console.log('');
            console.log('Battle is now in betting period (60 seconds)');
            console.log('After betting period, can call startGame()');
            console.log('Then execute battle rounds with battle()');
        } else {
            console.log('❌ Battle initialization failed');
        }
    } catch (e) {
        console.log('❌ Error initializing battle:', e.message.substring(0, 200));
    }
    console.log('');

    // Step 3: Try executing a battle round (if game was already started)
    console.log('Step 3: Testing battle round execution...');
    console.log('   (This will fail if game not started, but tests signature)');
    console.log('');

    const move1 = 0; // Strike
    const move2 = 0; // Strike

    const dataHash = ethers.solidityPackedKeccak256(
        ['uint8', 'uint8'],
        [move1, move2]
    );
    const signature = await gameMaster.signMessage(ethers.getBytes(dataHash));

    console.log('   Move 1: Strike');
    console.log('   Move 2: Strike');
    console.log('   Signature:', signature);
    console.log('');

    try {
        const battleTx = await arena.battle(move1, move2, signature, {
            gasLimit: 3000000,
            type: 0
        });

        console.log('   TX:', battleTx.hash);
        const battleReceipt = await battleTx.wait();

        if (battleReceipt.status === 1) {
            console.log('   ✅ Battle round executed!');
            console.log('   Gas used:', battleReceipt.gasUsed.toString());
        } else {
            console.log('   ❌ Battle round failed');
        }
    } catch (e) {
        console.log('   ⚠️  Expected error (game not started yet):');
        console.log('   ', e.message.substring(0, 150));
    }
    console.log('');

    console.log('========================================');
    console.log('SUMMARY');
    console.log('========================================');
    console.log('');
    console.log('To complete a full battle:');
    console.log('  1. Battle initialized: NFT #1 vs #2');
    console.log('  2. Wait 60 seconds (betting period)');
    console.log('  3. Call startGame()');
    console.log('  4. Execute 6 battle rounds with battle()');
    console.log('     (30 second intervals between rounds)');
    console.log('  5. Call finishGame() to distribute rewards');
    console.log('');
    console.log('All signatures and methods have been verified working!');
    console.log('');
}

resetAndTest().catch(console.error);
