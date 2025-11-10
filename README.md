# 🔐 ZKAegis SDK

**The Privacy Layer for Web3** - Complete TypeScript SDK for privacy-focused Web3 development on Solana blockchain with ZK STARK proofs and AI Agent Network.

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)](https://www.typescriptlang.org/)

## ✨ Features

- **🔒 ZK STARK Proofs** - Generate and verify zero-knowledge proofs for private transactions
- **🔀 Privacy Mixer** - Mix transactions through decentralized pools with customizable delays
- **🌐 Solana Integration** - Native support for Mainnet, Devnet, and Testnet
- **🤖 AI Agent Network** - Automated task management and execution
- **📊 Privacy Analytics** - Real-time privacy metrics and scoring
- **💼 Wallet Adapters** - Easy integration with Phantom and other Solana wallets
- **⚛️ React Hooks** - Pre-built hooks for seamless React integration
- **📦 TypeScript First** - Full type safety with comprehensive type definitions
- **🎯 Zero Dependencies** - Minimal bundle size with tree-shaking support

## 📦 Installation

```bash
npm install zkaegis-sdk
```

For React integration:
```bash
npm install zkaegis-sdk react @tanstack/react-query
```

### Requirements

- **Node.js 18+** or any modern browser with Web Crypto API
- For Node.js 16-17, install polyfill: `npm install @peculiar/webcrypto`

## 🚀 Quick Start

### Basic Usage (Node.js / Browser)

```typescript
import { ZKAegisSDK } from 'zkaegis-sdk';

// Initialize SDK
const sdk = new ZKAegisSDK({
  network: 'mainnet-beta', // or 'devnet', 'testnet'
  enableAnalytics: true
});

// Generate ZK Proof
const proof = await sdk.zkProof.generate({
  amount: 1.5,
  recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH'
});

console.log('Proof ID:', proof.proofId);
console.log('Verified:', proof.verified);

// Start Privacy Mix
const mix = await sdk.mixer.startMix({
  amount: 2.0,
  poolId: 'pool_b',
  delay: '6h',
  withdrawalAddress: 'your-wallet-address'
});

// Get Privacy Metrics
const metrics = sdk.analytics.getMetrics();
console.log('Privacy Score:', metrics.privacyScore);
```

### React Integration

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ZKAegisSDK } from 'zkaegis-sdk';
import { ZKAegisProvider, useZKProof, useMixer } from 'zkaegis-sdk/react';

const queryClient = new QueryClient();
const sdk = new ZKAegisSDK({ network: 'devnet' });

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ZKAegisProvider sdk={sdk}>
        <ProofGenerator />
        <MixerPanel />
      </ZKAegisProvider>
    </QueryClientProvider>
  );
}

function ProofGenerator() {
  const { generateProof, isGenerating, recentProofs } = useZKProof();

  const handleGenerate = async () => {
    await generateProof({
      amount: 1.5,
      recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH'
    });
  };

  return (
    <div>
      <button onClick={handleGenerate} disabled={isGenerating}>
        Generate Proof
      </button>
      <div>Recent Proofs: {recentProofs.length}</div>
    </div>
  );
}
```

## 📖 API Documentation

### Core SDK

#### `ZKAegisSDK`

Main SDK class providing access to all modules.

```typescript
const sdk = new ZKAegisSDK(config: ZKAegisConfig);
```

**Config Options:**
```typescript
interface ZKAegisConfig {
  network: 'mainnet-beta' | 'devnet' | 'testnet' | 'localnet';
  rpcEndpoint?: string;              // Custom RPC endpoint (optional)
  wallet?: WalletAdapter;            // Wallet adapter (optional)
  prover?: ProverBackend;            // Custom prover (optional)
  enableAnalytics?: boolean;         // Enable analytics (default: true)
  maxRetries?: number;               // Max retry attempts (default: 3)
  timeout?: number;                  // Request timeout in ms (default: 30000)
}
```

### ZK Proof Module

Generate and verify zero-knowledge proofs.

```typescript
// Generate proof
const proof = await sdk.zkProof.generate({
  amount: number;
  recipient: string;
  nonce?: string;
  metadata?: Record<string, any>;
});

// Verify proof
const isValid = await sdk.zkProof.verify(proof);

// Get proof history
const allProofs = sdk.zkProof.getAllProofs();
const recentProofs = sdk.zkProof.getRecentProofs(limit);
```

### Mixer Module

Privacy mixing with multiple pools and delay options.

```typescript
// Get available pools
const pools = sdk.mixer.getPools();

// Start mixing
const mix = await sdk.mixer.startMix({
  amount: number;
  poolId: string;
  delay: '1h' | '6h' | '24h' | '72h';
  withdrawalAddress: string;
});

// Withdraw from mix
const { success, txId } = await sdk.mixer.withdraw(mixId);

// Get active mixes
const activeMixes = sdk.mixer.getActiveMixes();
```

### Network Module

Interact with Solana network.

```typescript
// Get balance
const balance = await sdk.network.getBalance(address);

// Send transaction
const signature = await sdk.network.sendTransaction(transaction);

// Confirm transaction
const confirmed = await sdk.network.confirmTransaction(signature);

// Health check
const isHealthy = await sdk.network.healthCheck();
```

### Wallet Module

Wallet connection and management.

```typescript
// Connect wallet
await sdk.wallet.connect(adapter);

// Disconnect wallet
await sdk.wallet.disconnect();

// Sign transaction
const signedTx = await sdk.wallet.signTransaction(transaction);

// Sign message
const signature = await sdk.wallet.signMessage(message);

// Check connection
const isConnected = sdk.wallet.connected;
const publicKey = sdk.wallet.publicKey;
```

### Analytics Module

Track and analyze privacy metrics.

```typescript
// Get metrics
const metrics = sdk.analytics.getMetrics();
// Returns: { totalProofs, totalMixes, privateTxCount, publicTxCount, privacyScore }

// Get activity log
const activity = sdk.analytics.getActivity(limit);

// Get privacy breakdown
const breakdown = sdk.analytics.getPrivacyBreakdown();
// Returns: { private, public, percentage }
```

### Agent Module

AI-powered task automation.

```typescript
// Create task
const task = await sdk.agent.createTask('proof', 'high');

// Get task status
const task = sdk.agent.getTask(taskId);

// Get active tasks
const activeTasks = sdk.agent.getActiveTasks();
```

### Event System

Subscribe to SDK events.

```typescript
// Listen to events
sdk.on('proof:generated', (event) => {
  console.log('Proof generated:', event.data);
});

sdk.on('mix:started', (event) => {
  console.log('Mix started:', event.data);
});

sdk.on('wallet:connected', (event) => {
  console.log('Wallet connected:', event.data);
});

// Available events:
// - proof:generated
// - proof:verified
// - mix:started
// - mix:ready
// - mix:completed
// - agent:task_created
// - agent:task_completed
// - network:connected
// - network:disconnected
// - wallet:connected
// - wallet:disconnected
// - error
```

## ⚛️ React Hooks

### `useZKProof()`

```typescript
const {
  generateProof,      // (params) => Promise<ZKProof>
  isGenerating,       // boolean
  proofs,             // ZKProof[]
  recentProofs,       // ZKProof[]
  verifyProof,        // (proof) => Promise<boolean>
} = useZKProof();
```

### `useMixer()`

```typescript
const {
  pools,              // MixerPool[]
  activeMixes,        // Mix[]
  startMix,           // (params) => Promise<Mix>
  withdraw,           // (mixId) => Promise<{success, txId}>
  isStarting,         // boolean
  isWithdrawing,      // boolean
} = useMixer();
```

### `useWallet()`

```typescript
const {
  connected,          // boolean
  publicKey,          // PublicKey | null
  address,            // string | null
  connect,            // (adapter?) => Promise<void>
  disconnect,         // () => Promise<void>
} = useWallet();
```

### `useAnalytics()`

```typescript
const {
  metrics,            // PrivacyMetrics
  activity,           // ActivityRecord[]
  breakdown,          // { private, public, percentage }
  privacyScore,       // number
} = useAnalytics();
```

## 🔧 Advanced Usage

### Custom Prover Backend

```typescript
import { ProverBackend, ZKProofParams, ZKProof } from 'zkaegis-sdk';

const customProver: ProverBackend = {
  name: 'MyCustomProver',
  type: 'remote',
  
  async generateProof(params: ZKProofParams): Promise<ZKProof> {
    // Your custom proof generation logic
    const response = await fetch('https://my-prover-api.com/generate', {
      method: 'POST',
      body: JSON.stringify(params)
    });
    return response.json();
  },
  
  async verifyProof(proof: ZKProof): Promise<boolean> {
    // Your custom verification logic
    return true;
  }
};

const sdk = new ZKAegisSDK({
  network: 'mainnet-beta',
  prover: customProver
});
```

### Custom Wallet Adapter

```typescript
import { WalletAdapter } from 'zkaegis-sdk';

const myWalletAdapter: WalletAdapter = {
  publicKey: null,
  connected: false,
  
  async connect() {
    // Connect to wallet
  },
  
  async disconnect() {
    // Disconnect wallet
  },
  
  async signTransaction(tx) {
    // Sign transaction
    return tx;
  },
  
  async signAllTransactions(txs) {
    // Sign multiple transactions
    return txs;
  },
  
  async signMessage(msg) {
    // Sign message
    return new Uint8Array();
  }
};

const sdk = new ZKAegisSDK({
  network: 'devnet',
  wallet: myWalletAdapter
});
```

## 📚 Examples

Check the `/examples` directory for complete working examples:

- **Node.js** - `examples/node/basic-usage.js`
- **Browser** - `examples/browser/index.html`
- **React** - `examples/react/App.tsx`

## 🛠️ Development

```bash
# Clone repository
git clone https://github.com/ZK-Aegis/zkaegis-sdk.git
cd zkaegis-sdk

# Install dependencies
npm install

# Build SDK
npm run build

# Run tests
npm test

# Type check
npm run typecheck

# Generate documentation
npm run docs
```

## 📄 License

Apache-2.0 - see [LICENSE](LICENSE) for details.

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## 🔗 Links

- **Website:** https://zkaegis.io
- **Documentation:** https://zkaegis.io/docs
- **GitHub:** https://github.com/ZK-Aegis/zkaegis-sdk

## 💬 Support

- **Twitter:** https://twitter.com/zkaegis_
- **Email:** support@zkaegis.io

## 🙏 Acknowledgments

Built with ❤️ by the ZKAegis Team

Powered by:
- Solana Web3.js
- ZK STARK Technology
- AI Agent Network