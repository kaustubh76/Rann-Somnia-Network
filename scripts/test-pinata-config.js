/**
 * Test Pinata Configuration
 * Verifies that Pinata JWT and gateway URL are properly configured
 */

require('dotenv').config({ path: './frontend/.env.local' });

console.log('\n╔══════════════════════════════════════════════════╗');
console.log('║         PINATA CONFIGURATION TEST                ║');
console.log('╚══════════════════════════════════════════════════╝\n');

// Check environment variables
console.log('📋 Checking environment variables...\n');

const pinataJwt = process.env.PINATA_JWT;
const gatewayUrl = process.env.NEXT_PUBLIC_GATEWAY_URL;

if (!pinataJwt) {
  console.log('❌ PINATA_JWT: NOT SET');
} else {
  console.log('✅ PINATA_JWT: SET');
  console.log(`   Length: ${pinataJwt.length} characters`);
  console.log(`   Starts with: ${pinataJwt.substring(0, 20)}...`);
}

console.log('');

if (!gatewayUrl) {
  console.log('❌ NEXT_PUBLIC_GATEWAY_URL: NOT SET');
} else {
  console.log('✅ NEXT_PUBLIC_GATEWAY_URL: SET');
  console.log(`   URL: ${gatewayUrl}`);
}

console.log('\n' + '='.repeat(60));
console.log('CONFIGURATION STATUS');
console.log('='.repeat(60));

if (pinataJwt && gatewayUrl) {
  console.log('\n✅ All Pinata configuration variables are set!');
  console.log('\n📝 Next steps:');
  console.log('   1. Ensure frontend is running: npm run dev');
  console.log('   2. Try uploading a Yodha NFT');
  console.log('   3. Check browser console and server logs for errors');
} else {
  console.log('\n❌ Missing configuration!');
  console.log('\n🔧 Required environment variables in frontend/.env.local:');
  console.log('   PINATA_JWT=your_jwt_token');
  console.log('   NEXT_PUBLIC_GATEWAY_URL=your_gateway_url');
}

console.log('\n');
