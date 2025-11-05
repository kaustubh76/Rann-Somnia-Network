/**
 * Storage Reader Library for RANN Contracts
 *
 * Since getter functions were removed from Kurukshetra to reduce contract size,
 * this library provides direct storage slot reading utilities.
 *
 * Background: Kurukshetra was 35KB (43% over EIP-170 24KB limit). Removing
 * 23 getter functions reduced it to 12.5KB, enabling deployment.
 */

import { ethers } from 'ethers';

// =============================================================================
// Storage Slot Mappings for Kurukshetra Contract
// =============================================================================

/**
 * Storage layout for Kurukshetra.sol
 * Based on Solidity storage rules and contract structure
 */
export const KURUKSHETRA_STORAGE_SLOTS = {
    // Immutable variables (stored in bytecode, not storage)
    // i_rannToken, i_yodhaNFTCollection, i_costToInfluence, i_betAmount, etc.

    // State variables (in storage)
    gameState: 0,                    // GameState enum (0=NotInitialized, 1=Betting, 2=InProgress, 3=Finished)
    s_yodhaOneNFTId: 1,             // uint256
    s_yodhaTwoNFTId: 2,             // uint256
    s_gameInitialized: 3,            // bool
    s_costToInfluenceYodhaOne: 4,   // uint256
    s_costToInfluenceYodhaTwo: 5,   // uint256
    s_totalInfluenceOnYodhaOne: 6,  // uint256
    s_totalInfluenceOnYodhaTwo: 7,  // uint256
    s_totalDefluenceOnYodhaOne: 8,  // uint256
    s_totalDefluenceOnYodhaTwo: 9,  // uint256
    s_yodhaOneHP: 10,               // uint256
    s_yodhaTwoHP: 11,               // uint256
    s_yodhaOneOriginalHP: 12,       // uint256
    s_yodhaTwoOriginalHP: 13,       // uint256
    s_totalBetOnYodhaOne: 14,       // uint256
    s_totalBetOnYodhaTwo: 15,       // uint256
    s_currentRound: 16,             // uint8
    s_gameStartTime: 17,            // uint256
    s_lastBattleTime: 18,           // uint256
    s_playerOneBetAddresses: 19,    // address[] (array slot)
    s_playerTwoBetAddresses: 20,    // address[] (array slot)
    // Mappings start after simple types
    s_playerOneBetAmounts: 21,      // mapping(address => uint256)
    s_playerTwoBetAmounts: 22,      // mapping(address => uint256)
};

// =============================================================================
// Utility Functions
// =============================================================================

/**
 * Read a simple storage slot (uint256, bool, address, enum)
 */
export async function readStorageSlot(
    provider: ethers.Provider,
    contractAddress: string,
    slot: number
): Promise<bigint> {
    const value = await provider.getStorage(contractAddress, slot);
    return BigInt(value);
}

/**
 * Read a boolean from storage
 */
export async function readBool(
    provider: ethers.Provider,
    contractAddress: string,
    slot: number
): Promise<boolean> {
    const value = await readStorageSlot(provider, contractAddress, slot);
    return value !== 0n;
}

/**
 * Read an address from storage
 */
export async function readAddress(
    provider: ethers.Provider,
    contractAddress: string,
    slot: number
): Promise<string> {
    const value = await readStorageSlot(provider, contractAddress, slot);
    return ethers.getAddress('0x' + value.toString(16).padStart(40, '0'));
}

/**
 * Read uint8 from storage
 */
export async function readUint8(
    provider: ethers.Provider,
    contractAddress: string,
    slot: number
): Promise<number> {
    const value = await readStorageSlot(provider, contractAddress, slot);
    return Number(value & 0xFFn);
}

/**
 * Read array length
 */
export async function readArrayLength(
    provider: ethers.Provider,
    contractAddress: string,
    slot: number
): Promise<bigint> {
    return await readStorageSlot(provider, contractAddress, slot);
}

/**
 * Read array element
 */
export async function readArrayElement(
    provider: ethers.Provider,
    contractAddress: string,
    arraySlot: number,
    index: number
): Promise<bigint> {
    // Array elements are stored at keccak256(slot) + index
    const baseSlot = ethers.solidityPackedKeccak256(['uint256'], [arraySlot]);
    const elementSlot = BigInt(baseSlot) + BigInt(index);
    const value = await provider.getStorage(contractAddress, elementSlot);
    return BigInt(value);
}

/**
 * Read mapping value
 */
export async function readMapping(
    provider: ethers.Provider,
    contractAddress: string,
    mappingSlot: number,
    key: string
): Promise<bigint> {
    // Mapping values are stored at keccak256(key . slot)
    const slot = ethers.solidityPackedKeccak256(
        ['address', 'uint256'],
        [key, mappingSlot]
    );
    const value = await provider.getStorage(contractAddress, slot);
    return BigInt(value);
}

// =============================================================================
// High-Level Kurukshetra Reading Functions
// =============================================================================

export enum GameState {
    NotInitialized = 0,
    Betting = 1,
    InProgress = 2,
    Finished = 3
}

/**
 * Get current game state
 */
export async function getGameState(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<GameState> {
    const value = await readStorageSlot(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.gameState
    );
    return Number(value) as GameState;
}

/**
 * Get game state as string
 */
export async function getGameStateString(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<string> {
    const state = await getGameState(provider, arenaAddress);
    const states = ['Not Initialized', 'Betting Period', 'Battle In Progress', 'Battle Finished'];
    return states[state];
}

/**
 * Check if game is initialized
 */
export async function isGameInitialized(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<boolean> {
    return await readBool(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_gameInitialized
    );
}

/**
 * Get fighter NFT IDs
 */
export async function getFighters(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<{ yodhaOne: bigint; yodhaTwo: bigint }> {
    const yodhaOne = await readStorageSlot(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_yodhaOneNFTId
    );
    const yodhaTwo = await readStorageSlot(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_yodhaTwoNFTId
    );
    return { yodhaOne, yodhaTwo };
}

/**
 * Get current HP for both fighters
 */
export async function getCurrentHP(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<{ yodhaOneHP: bigint; yodhaTwoHP: bigint }> {
    const yodhaOneHP = await readStorageSlot(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_yodhaOneHP
    );
    const yodhaTwoHP = await readStorageSlot(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_yodhaTwoHP
    );
    return { yodhaOneHP, yodhaTwoHP };
}

/**
 * Get total bets on each fighter
 */
export async function getTotalBets(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<{ yodhaOne: bigint; yodhaTwo: bigint }> {
    const yodhaOne = await readStorageSlot(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_totalBetOnYodhaOne
    );
    const yodhaTwo = await readStorageSlot(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_totalBetOnYodhaTwo
    );
    return { yodhaOne, yodhaTwo };
}

/**
 * Get current battle round
 */
export async function getCurrentRound(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<number> {
    return await readUint8(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_currentRound
    );
}

/**
 * Get game start time
 */
export async function getGameStartTime(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<bigint> {
    return await readStorageSlot(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_gameStartTime
    );
}

/**
 * Get last battle time
 */
export async function getLastBattleTime(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<bigint> {
    return await readStorageSlot(
        provider,
        arenaAddress,
        KURUKSHETRA_STORAGE_SLOTS.s_lastBattleTime
    );
}

/**
 * Get player's bet amount
 */
export async function getPlayerBet(
    provider: ethers.Provider,
    arenaAddress: string,
    playerAddress: string,
    fighter: 1 | 2
): Promise<bigint> {
    const slot = fighter === 1
        ? KURUKSHETRA_STORAGE_SLOTS.s_playerOneBetAmounts
        : KURUKSHETRA_STORAGE_SLOTS.s_playerTwoBetAmounts;

    return await readMapping(provider, arenaAddress, slot, playerAddress);
}

/**
 * Get all information about current game
 */
export async function getGameInfo(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<{
    state: GameState;
    stateString: string;
    initialized: boolean;
    fighters: { yodhaOne: bigint; yodhaTwo: bigint };
    hp: { yodhaOneHP: bigint; yodhaTwoHP: bigint };
    bets: { yodhaOne: bigint; yodhaTwo: bigint };
    round: number;
    gameStartTime: bigint;
    lastBattleTime: bigint;
}> {
    const [state, stateString, initialized, fighters, hp, bets, round, gameStartTime, lastBattleTime] =
        await Promise.all([
            getGameState(provider, arenaAddress),
            getGameStateString(provider, arenaAddress),
            isGameInitialized(provider, arenaAddress),
            getFighters(provider, arenaAddress),
            getCurrentHP(provider, arenaAddress),
            getTotalBets(provider, arenaAddress),
            getCurrentRound(provider, arenaAddress),
            getGameStartTime(provider, arenaAddress),
            getLastBattleTime(provider, arenaAddress),
        ]);

    return {
        state,
        stateString,
        initialized,
        fighters,
        hp,
        bets,
        round,
        gameStartTime,
        lastBattleTime,
    };
}

// =============================================================================
// Example Usage
// =============================================================================

/**
 * Example: Display current game information
 */
export async function displayGameInfo(
    provider: ethers.Provider,
    arenaAddress: string
): Promise<void> {
    console.log('='.repeat(60));
    console.log('ARENA GAME INFORMATION');
    console.log('='.repeat(60));
    console.log(`Arena: ${arenaAddress}`);
    console.log('');

    const info = await getGameInfo(provider, arenaAddress);

    console.log(`Game State: ${info.stateString}`);
    console.log(`Initialized: ${info.initialized ? 'Yes' : 'No'}`);
    console.log('');

    if (info.initialized) {
        console.log('Fighters:');
        console.log(`  - Yodha One: NFT #${info.fighters.yodhaOne}`);
        console.log(`  - Yodha Two: NFT #${info.fighters.yodhaTwo}`);
        console.log('');

        console.log('Current HP:');
        console.log(`  - Yodha One: ${info.hp.yodhaOneHP}`);
        console.log(`  - Yodha Two: ${info.hp.yodhaTwoHP}`);
        console.log('');

        console.log('Total Bets:');
        console.log(`  - On Yodha One: ${ethers.formatEther(info.bets.yodhaOne)} RANN`);
        console.log(`  - On Yodha Two: ${ethers.formatEther(info.bets.yodhaTwo)} RANN`);
        console.log('');

        console.log(`Current Round: ${info.round}`);
        console.log('');
    }

    console.log('='.repeat(60));
}
