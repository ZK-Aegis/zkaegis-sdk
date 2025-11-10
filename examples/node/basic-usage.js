const { ZKAegisSDK } = require('zkaegis-sdk');

async function main() {
  const sdk = new ZKAegisSDK({
    network: 'devnet',
    enableAnalytics: true
  });

  console.log('ZKAegis SDK Version:', sdk.getVersion());
  console.log('Network:', sdk.getConfig().network);
  
  const isHealthy = await sdk.healthCheck();
  console.log('Network healthy:', isHealthy);

  const proof = await sdk.zkProof.generate({
    amount: 1.5,
    recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH'
  });
  
  console.log('Generated proof:', proof.proofId);
  console.log('Proof hash:', proof.proofHash);
  console.log('Verified:', proof.verified);

  const pools = sdk.mixer.getPools();
  console.log('\nAvailable pools:', pools.length);
  pools.forEach(pool => {
    console.log(`- ${pool.name}: ${pool.minAmount}-${pool.maxAmount} SOL`);
  });

  const metrics = sdk.analytics.getMetrics();
  console.log('\nPrivacy metrics:', metrics);
}

main().catch(console.error);
