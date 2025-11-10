import { Connection, PublicKey, Transaction } from '@solana/web3.js';

export type SolanaNetwork = 'mainnet-beta' | 'devnet' | 'testnet' | 'localnet';

export interface ZKAegisConfig {
  network: SolanaNetwork;
  rpcEndpoint?: string;
  wallet?: WalletAdapter;
  prover?: ProverBackend;
  enableAnalytics?: boolean;
  maxRetries?: number;
  timeout?: number;
}

export interface WalletAdapter {
  publicKey: PublicKey | null;
  connected: boolean;
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  signTransaction(transaction: Transaction): Promise<Transaction>;
  signAllTransactions(transactions: Transaction[]): Promise<Transaction[]>;
  signMessage(message: Uint8Array): Promise<Uint8Array>;
}

export interface ZKProofParams {
  amount: number;
  recipient: string;
  nonce?: string;
  metadata?: Record<string, any>;
}

export interface ZKProof {
  proofId: string;
  transactionId: string;
  amount: number;
  recipient: string;
  proofHash: string;
  timestamp: number;
  verified: boolean;
  signature?: string;
}

export interface MixerPool {
  poolId: string;
  name: string;
  minAmount: number;
  maxAmount: number;
  liquidity: number;
  activeDeposits: number;
  fee: number;
}

export interface MixParams {
  amount: number;
  poolId: string;
  delay: '1h' | '6h' | '24h' | '72h';
  withdrawalAddress: string;
}

export interface Mix {
  mixId: string;
  depositAddress: string;
  amount: number;
  poolId: string;
  delay: string;
  withdrawalAddress: string;
  status: 'pending' | 'mixing' | 'ready' | 'completed' | 'failed';
  createdAt: number;
  readyAt?: number;
  completedAt?: number;
}

export interface PrivacyMetrics {
  totalProofs: number;
  totalMixes: number;
  privateTxCount: number;
  publicTxCount: number;
  privacyScore: number;
  activeAgents: number;
}

export interface AgentTask {
  taskId: string;
  type: 'proof' | 'mix' | 'analysis' | 'monitor';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
  completedAt?: number;
  result?: any;
  error?: string;
}

export interface ProverBackend {
  name: string;
  type: 'local' | 'remote' | 'mock';
  generateProof(params: ZKProofParams): Promise<ZKProof>;
  verifyProof(proof: ZKProof): Promise<boolean>;
}

export type EventType = 
  | 'proof:generated'
  | 'proof:verified'
  | 'mix:started'
  | 'mix:ready'
  | 'mix:completed'
  | 'agent:task_created'
  | 'agent:task_completed'
  | 'network:connected'
  | 'network:disconnected'
  | 'wallet:connected'
  | 'wallet:disconnected'
  | 'error';

export interface SDKEvent {
  type: EventType;
  timestamp: number;
  data: any;
}

export interface EventListener {
  (event: SDKEvent): void;
}
