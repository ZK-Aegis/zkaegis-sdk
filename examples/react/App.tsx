import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ZKAegisSDK } from 'zkaegis-sdk';
import { ZKAegisProvider, useZKProof, useMixer, useAnalytics } from 'zkaegis-sdk/react';

const queryClient = new QueryClient();
const sdk = new ZKAegisSDK({
  network: 'devnet',
  enableAnalytics: true
});

function ProofGenerator() {
  const { generateProof, isGenerating, recentProofs } = useZKProof();

  const handleGenerate = async () => {
    await generateProof({
      amount: 1.5,
      recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH'
    });
  };

  return (
    <div className="card">
      <h2>ZK Proof Generator</h2>
      <button onClick={handleGenerate} disabled={isGenerating}>
        {isGenerating ? 'Generating...' : 'Generate Proof'}
      </button>
      <div className="proofs-list">
        <h3>Recent Proofs ({recentProofs.length})</h3>
        {recentProofs.map(proof => (
          <div key={proof.proofId} className="proof-item">
            <span>{proof.proofId}</span>
            <span>{proof.amount} SOL</span>
            <span>{proof.verified ? '✓ Verified' : '✗ Unverified'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MixerPanel() {
  const { pools, activeMixes, startMix, withdraw, isStarting } = useMixer();

  const handleStartMix = async () => {
    await startMix({
      amount: 1.0,
      poolId: 'pool_a',
      delay: '6h',
      withdrawalAddress: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH'
    });
  };

  return (
    <div className="card">
      <h2>Privacy Mixer</h2>
      
      <h3>Pools</h3>
      {pools.map(pool => (
        <div key={pool.poolId} className="pool-item">
          <strong>{pool.name}</strong>
          <span>{pool.minAmount}-{pool.maxAmount} SOL</span>
          <span>Liquidity: {pool.liquidity} SOL</span>
        </div>
      ))}

      <button onClick={handleStartMix} disabled={isStarting}>
        {isStarting ? 'Starting...' : 'Start Mix'}
      </button>

      <h3>Active Mixes ({activeMixes.length})</h3>
      {activeMixes.map(mix => (
        <div key={mix.mixId} className="mix-item">
          <span>{mix.amount} SOL</span>
          <span>{mix.status}</span>
          {mix.status === 'ready' && (
            <button onClick={() => withdraw(mix.mixId)}>
              Withdraw
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function AnalyticsPanel() {
  const { metrics, privacyScore, breakdown } = useAnalytics();

  return (
    <div className="card">
      <h2>Privacy Analytics</h2>
      <div className="metrics">
        <div className="metric">
          <span>Privacy Score</span>
          <strong>{privacyScore.toFixed(1)}%</strong>
        </div>
        <div className="metric">
          <span>Total Proofs</span>
          <strong>{metrics?.totalProofs || 0}</strong>
        </div>
        <div className="metric">
          <span>Total Mixes</span>
          <strong>{metrics?.totalMixes || 0}</strong>
        </div>
        {breakdown && (
          <div className="metric">
            <span>Private Transactions</span>
            <strong>{breakdown.private} ({breakdown.percentage.toFixed(1)}%)</strong>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ZKAegisProvider sdk={sdk}>
        <div className="app">
          <header>
            <h1>🔐 ZKAegis SDK Demo</h1>
            <p>Privacy Layer for Web3</p>
          </header>
          
          <main>
            <ProofGenerator />
            <MixerPanel />
            <AnalyticsPanel />
          </main>
        </div>
      </ZKAegisProvider>
    </QueryClientProvider>
  );
}
