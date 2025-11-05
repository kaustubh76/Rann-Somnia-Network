/**
 * Check Current Game State
 * Queries the arena contract to see current battle status
 */

const { ethers } = require('ethers');

const RPC_URL = 'https://dream-rpc.somnia.network/';
const UNRANKED_ARENA = '0xd02420AD21e1Da3B2815Bec164b1aC41B6b8bd7E';

const provider = new ethers.JsonRpcProvider(RPC_URL);

// Storage slots for Kurukshetra contract state
// Based on contract structure, we need to read storage directly
async function checkGameState() {
    console.log('========================================');
    console.log('  CHECKING GAME STATE');
    console.log('========================================');
    console.log('');
    console.log('Arena address:', UNRANKED_ARENA);
    console.log('');

    // Try to read various storage slots to understand game state
    // Slot 0: Game state enum (0=None, 1=Betting, 2=InProgress, 3=Finished)
    const slot0 = await provider.getStorage(UNRANKED_ARENA, 0);
    console.log('Storage slot 0 (game state):', slot0);

    // Decode game state
    const gameState = parseInt(slot0, 16);
    const states = ['None/Idle', 'Betting Period', 'In Progress', 'Finished'];
    console.log('Game state:', states[gameState] || 'Unknown');
    console.log('');

    // Slot 1: s_yodhaOneNFTId
    const slot1 = await provider.getStorage(UNRANKED_ARENA, 1);
    const nftId1 = parseInt(slot1, 16);
    console.log('Fighter 1 NFT ID:', nftId1);

    // Slot 2: s_yodhaTwoNFTId
    const slot2 = await provider.getStorage(UNRANKED_ARENA, 2);
    const nftId2 = parseInt(slot2, 16);
    console.log('Fighter 2 NFT ID:', nftId2);
    console.log('');

    // Check if we can read code
    const code = await provider.getCode(UNRANKED_ARENA);
    console.log('Contract has code:', code !== '0x');
    console.log('Code size:', code.length, 'bytes');
    console.log('');

    // Recommendations based on state
    console.log('========================================');
    console.log('RECOMMENDATIONS');
    console.log('========================================');
    console.log('');

    if (gameState === 0) {
        console.log('✅ Arena is idle - ready for new battle');
        console.log('   You can initializeGame() with NFT IDs');
    } else if (gameState === 1) {
        console.log('⚠️  Arena is in betting period');
        console.log('   You can place bets, then wait 60s to startGame()');
    } else if (gameState === 2) {
        console.log('⚠️  Battle is in progress');
        console.log('   You can execute battle() rounds');
        console.log('   After 6 rounds or 10000 damage, call finishGame()');
    } else if (gameState === 3) {
        console.log('⚠️  Battle is finished but not reset');
        console.log('   Call finishGame() to distribute rewards and reset');
    }
    console.log('');
}

checkGameState().catch(console.error);
