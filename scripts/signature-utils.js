/**
 * Signature Generation Utility for RANN Game Testing
 *
 * This utility generates ECDSA signatures required by the contracts
 * for testing without actual NEAR AI integration.
 *
 * Uses GAME_MASTER private key to sign data.
 */

const { ethers } = require('ethers');

// GAME_MASTER account (NEAR AI Public Key address)
// This is the address that contracts expect signatures from
const GAME_MASTER_ADDRESS = '0x5c6E63E3681D4EB7dEeaA0B4e6C552C636d28263';

// ACTUAL GAME_MASTER PRIVATE KEY (from env)
const SIGNER_PRIVATE_KEY = '0x860c4d18569ec3e4a799bf65d6fbb0cf8f272eabcc3264966f60dad165681f4f';

const signer = new ethers.Wallet(SIGNER_PRIVATE_KEY);

console.log('Signer Address:', signer.address);
console.log('Expected Address:', GAME_MASTER_ADDRESS);

if (signer.address.toLowerCase() !== GAME_MASTER_ADDRESS.toLowerCase()) {
    console.warn('\n⚠️  WARNING: Signer address does not match GAME_MASTER address!');
    console.warn('Signatures will be INVALID for on-chain verification.');
    console.warn('This private key belongs to:', signer.address);
    console.warn('Contracts expect signatures from:', GAME_MASTER_ADDRESS);
    console.warn('\nYou need the actual GAME_MASTER private key for valid signatures.\n');
}

/**
 * Generate signature for assignTraitsAndMoves
 *
 * @param {number} tokenId - NFT token ID
 * @param {number} strength - Strength trait (0-10000)
 * @param {number} wit - Wit trait (0-10000)
 * @param {number} charisma - Charisma trait (0-10000)
 * @param {number} defence - Defence trait (0-10000)
 * @param {number} luck - Luck trait (0-10000)
 * @param {string} strike - Strike move name
 * @param {string} taunt - Taunt move name
 * @param {string} dodge - Dodge move name
 * @param {string} special - Special move name
 * @param {string} recover - Recover move name
 * @returns {Promise<string>} Signature bytes
 */
async function signTraitsAndMoves(tokenId, strength, wit, charisma, defence, luck, strike, taunt, dodge, special, recover) {
    // Encode data exactly as contract does: abi.encodePacked()
    const dataHash = ethers.solidityPackedKeccak256(
        ['uint16', 'uint16', 'uint16', 'uint16', 'uint16', 'uint16', 'string', 'string', 'string', 'string', 'string'],
        [tokenId, strength, wit, charisma, defence, luck, strike, taunt, dodge, special, recover]
    );

    // Sign with Ethereum signed message prefix
    const signature = await signer.signMessage(ethers.getBytes(dataHash));

    return signature;
}

/**
 * Generate signature for battle moves
 *
 * @param {number} yodhaOneMove - Move for fighter 1 (0-4: Strike, Taunt, Dodge, Special, Recover)
 * @param {number} yodhaTwoMove - Move for fighter 2 (0-4)
 * @returns {Promise<string>} Signature bytes
 */
async function signBattleMoves(yodhaOneMove, yodhaTwoMove) {
    // Encode data exactly as contract does: abi.encodePacked(uint8, uint8)
    const dataHash = ethers.solidityPackedKeccak256(
        ['uint8', 'uint8'],
        [yodhaOneMove, yodhaTwoMove]
    );

    // Sign with Ethereum signed message prefix
    const signature = await signer.signMessage(ethers.getBytes(dataHash));

    return signature;
}

/**
 * Generate signature for updateTraits in Gurukul
 *
 * @param {number} tokenId - NFT token ID
 * @param {number} strength - New strength value
 * @param {number} wit - New wit value
 * @param {number} charisma - New charisma value
 * @param {number} defence - New defence value
 * @param {number} luck - New luck value
 * @returns {Promise<string>} Signature bytes
 */
async function signUpdateTraits(tokenId, strength, wit, charisma, defence, luck) {
    const dataHash = ethers.solidityPackedKeccak256(
        ['uint256', 'uint16', 'uint16', 'uint16', 'uint16', 'uint16'],
        [tokenId, strength, wit, charisma, defence, luck]
    );

    const signature = await signer.signMessage(ethers.getBytes(dataHash));

    return signature;
}

// Example usage
async function examples() {
    console.log('\n========== Signature Generation Examples ==========\n');

    // Example 1: Sign traits for NFT #1
    console.log('Example 1: Signing traits for NFT #1');
    const traitsSignature = await signTraitsAndMoves(
        1,      // tokenId
        5000,   // strength
        6000,   // wit
        4500,   // charisma
        5500,   // defence
        7000,   // luck
        'Thunderous Strike',  // strike
        'Mocking Taunt',      // taunt
        'Swift Dodge',        // dodge
        'Ultimate Blast',     // special
        'Healing Meditation'  // recover
    );
    console.log('Signature:', traitsSignature);
    console.log('');

    // Example 2: Sign battle moves
    console.log('Example 2: Signing battle moves');
    const battleSignature = await signBattleMoves(
        0,  // yodhaOneMove: Strike
        2   // yodhaTwoMove: Dodge
    );
    console.log('Signature:', battleSignature);
    console.log('');

    // Example 3: Cast command for assignTraitsAndMoves
    console.log('Example 3: Cast command to assign traits on-chain:');
    console.log(`
cast send 0xYODHA_NFT_ADDRESS \\
  "assignTraitsAndMoves(uint16,uint16,uint16,uint16,uint16,uint16,string,string,string,string,string,bytes)" \\
  1 5000 6000 4500 5500 7000 \\
  "Thunderous Strike" "Mocking Taunt" "Swift Dodge" "Ultimate Blast" "Healing Meditation" \\
  "${traitsSignature}" \\
  --rpc-url https://dream-rpc.somnia.network/ \\
  --private-key YOUR_KEY \\
  --legacy
    `);
}

// Run examples if called directly
if (require.main === module) {
    examples().catch(console.error);
}

module.exports = {
    signTraitsAndMoves,
    signBattleMoves,
    signUpdateTraits,
    GAME_MASTER_ADDRESS
};
