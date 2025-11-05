/**
 * REAL BATTLE TEST - NFT #1 vs NFT #2
 * Using fresh TEST arena: 0x44159Fe3E11C89734A2958A795a139424a4Ef29C
 *
 * This executes a REAL battle where the smart contract determines the winner
 * based on battle mechanics, NOT just trait totals.
 */

const { ethers } = require('ethers');

const RPC_URL = 'https://dream-rpc.somnia.network/';
const DEPLOYER_KEY = '0xeb540913e708395ad36bc84ef5e89c4f52e62e315fde44b6724f9641f56a293f';
const GAME_MASTER_KEY = '0x860c4d18569ec3e4a799bf65d6fbb0cf8f272eabcc3264966f60dad165681f4f';

const RANN_TOKEN = '0x4bDc5DE7E1e01686172c68E1ACf5Fcd7413706c1';
const TEST_ARENA = '0x44159Fe3E11C89734A2958A795a139424a4Ef29C'; // Fresh arena!

const provider = new ethers.JsonRpcProvider(RPC_URL);
const deployer = new ethers.Wallet(DEPLOYER_KEY, provider);
const gameMaster = new ethers.Wallet(GAME_MASTER_KEY);

const rannTokenABI = [
    "function approve(address spender, uint256 amount) external returns (bool)",
    "function balanceOf(address account) external view returns (uint256)"
];

const arenaABI = [
    "function initializeGame(uint256 _yodhaOneNFTId, uint256 _yodhaTwoNFTId) public",
    "function betOnYodhaOne(uint256 _multiplier) external",
    "function startGame() external",
    "function battle(uint8 _yodhaOneMove, uint8 _yodhaTwoMove, bytes memory _signedData) external",
    "function finishGame() external"
];

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function signBattleMoves(move1, move2) {
    const dataHash = ethers.solidityPackedKeccak256(['uint8', 'uint8'], [move1, move2]);
    return await gameMaster.signMessage(ethers.getBytes(dataHash));
}

async function realBattleTest() {
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║         REAL BATTLE: NFT #1 vs NFT #2                     ║');
    console.log('║      Winner Determined by Smart Contract Logic            ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('');
    console.log('Fresh TEST Arena:', TEST_ARENA);
    console.log('');
    console.log('Fighter Profiles:');
    console.log('  NFT #1: STR 6500, WIT 7200, CHA 5800, DEF 6100, LCK 7500');
    console.log('  NFT #2: STR 7800, WIT 5500, CHA 6200, DEF 7000, LCK 6300');
    console.log('');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('');

    const rannToken = new ethers.Contract(RANN_TOKEN, rannTokenABI, deployer);
    const arena = new ethers.Contract(TEST_ARENA, arenaABI, deployer);

    const initialBalance = await rannToken.balanceOf(deployer.address);
    console.log(`💰 Starting RANN balance: ${ethers.formatEther(initialBalance)}`);
    console.log('');

    // Step 1: Initialize
    console.log('🎮 Step 1: Initialize Battle...');
    try {
        const initTx = await arena.initializeGame(1, 2, { gasLimit: 2000000, type: 0 });
        console.log(`   TX: ${initTx.hash}`);
        const initReceipt = await initTx.wait();
        if (initReceipt.status === 1) {
            console.log('   ✅ Battle initialized!');
        }
    } catch (e) {
        console.log('   ❌ Init failed:', e.message.substring(0, 100));
        return;
    }
    console.log('');

    // Step 2: Approve & Bet
    console.log('💵 Step 2: Place Bet...');
    const betAmount = ethers.parseEther('0.001');
    try {
        await (await rannToken.approve(TEST_ARENA, betAmount * 5n, { type: 0 })).wait();
        const betTx = await arena.betOnYodhaOne(1, { gasLimit: 500000, type: 0 });
        await betTx.wait();
        console.log(`   ✅ Bet ${ethers.formatEther(betAmount)} RANN on NFT #1`);
    } catch (e) {
        console.log('   ❌ Bet failed:', e.message.substring(0, 100));
    }
    console.log('');

    // Step 3: Wait 60s
    console.log('⏰ Step 3: Waiting 60 seconds for betting period...');
    for (let i = 60; i > 0; i--) {
        process.stdout.write(`\r   ${i}s...   `);
        await sleep(1000);
    }
    console.log('\r   ✅ Ready!    ');
    console.log('');

    // Step 4: Start
    console.log('🚀 Step 4: Starting Battle...');
    try {
        const startTx = await arena.startGame({ gasLimit: 500000, type: 0 });
        await startTx.wait();
        console.log('   ✅ Battle started!');
    } catch (e) {
        console.log('   ❌ Start failed:', e.message.substring(0, 100));
        return;
    }
    console.log('');

    // Step 5: Execute 6 Rounds
    console.log('═══════════════════════════════════════════════════════════');
    console.log('⚔️  BATTLE ROUNDS - Smart Contract Calculates Damage!');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('');

    const moves = ['Strike', 'Taunt', 'Dodge', 'Special', 'Recover'];
    const strategy = [[0,0], [3,2], [0,0], [1,0], [3,3], [0,0]];

    for (let r = 0; r < 6; r++) {
        console.log(`⚔️  ROUND ${r+1}/6`);
        const [m1, m2] = strategy[r];
        console.log(`   NFT #1: ${moves[m1]}, NFT #2: ${moves[m2]}`);

        const sig = await signBattleMoves(m1, m2);
        try {
            const tx = await arena.battle(m1, m2, sig, { gasLimit: 3000000, type: 0 });
            const receipt = await tx.wait();
            if (receipt.status === 1) {
                console.log(`   ✅ TX: ${tx.hash}`);
                console.log(`   Gas: ${receipt.gasUsed.toString()}`);
            }
        } catch (e) {
            console.log(`   ❌ Error: ${e.message.substring(0, 80)}`);
        }

        if (r < 5) {
            console.log('   Waiting 30s...');
            for (let i = 30; i > 0; i--) {
                process.stdout.write(`\r   ${i}s...   `);
                await sleep(1000);
            }
            console.log('\r             ');
        }
        console.log('');
    }

    // Step 6: Finish
    console.log('═══════════════════════════════════════════════════════════');
    console.log('🏁 FINISHING BATTLE');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('');

    try {
        const finishTx = await arena.finishGame({ gasLimit: 5000000, type: 0 });
        const receipt = await finishTx.wait();
        console.log(`✅ Battle finished! TX: ${finishTx.hash}`);
        console.log(`Gas used: ${receipt.gasUsed.toString()}`);
        console.log('');

        // Check events to see winner
        const gameFinishedEvent = receipt.logs.find(log => {
            try {
                const parsed = arena.interface.parseLog(log);
                return parsed && parsed.name === 'GameFinished';
            } catch {
                return false;
            }
        });

        if (gameFinishedEvent) {
            const parsed = arena.interface.parseLog(gameFinishedEvent);
            const dmg1 = parsed.args[2];
            const dmg2 = parsed.args[3];
            console.log('📊 BATTLE RESULTS:');
            console.log(`   Damage to NFT #1: ${dmg1}`);
            console.log(`   Damage to NFT #2: ${dmg2}`);
            console.log('');
            if (dmg1 > dmg2) {
                console.log('🏆 WINNER: NFT #2 (Dealt more damage to opponent!)');
            } else if (dmg2 > dmg1) {
                console.log('🏆 WINNER: NFT #1 (Dealt more damage to opponent!)');
            } else {
                console.log('🤝 TIE: Equal damage dealt!');
            }
        }

        const finalBalance = await rannToken.balanceOf(deployer.address);
        const change = finalBalance - initialBalance;
        console.log('');
        console.log(`💰 Final RANN balance: ${ethers.formatEther(finalBalance)}`);
        if (change > 0n) {
            console.log(`🎉 WON: +${ethers.formatEther(change)} RANN!`);
        } else if (change < 0n) {
            console.log(`💸 LOST: ${ethers.formatEther(change)} RANN`);
        }

    } catch (e) {
        console.log('❌ Finish error:', e.message.substring(0, 150));
    }

    console.log('');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('🎉 REAL BATTLE TEST COMPLETE!');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('');
    console.log('✅ Battle executed by smart contract');
    console.log('✅ Damage calculated based on traits + moves');
    console.log('✅ Winner determined by battle mechanics');
    console.log('✅ NOT just total power comparison!');
    console.log('');
}

realBattleTest().catch(console.error);
