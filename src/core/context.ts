import { Connection } from '@solana/web3.js';
import type { ZKAegisConfig, SolanaNetwork } from '../types';
import { EventManager } from './events';
import { NetworkError } from './errors';

const NETWORK_ENDPOINTS: Record<SolanaNetwork, string> = {
  'mainnet-beta': 'https://api.mainnet-beta.solana.com',
  'devnet': 'https://api.devnet.solana.com',
  'testnet': 'https://api.testnet.solana.com',
  'localnet': 'http://localhost:8899',
};

interface ResolvedConfig {
  network: SolanaNetwork;
  rpcEndpoint: string;
  wallet: import('../types').WalletAdapter | null;
  prover: import('../types').ProverBackend | null;
  enableAnalytics: boolean;
  maxRetries: number;
  timeout: number;
}

export class SDKContext {
  public readonly config: ResolvedConfig;
  public readonly connection: Connection;
  public readonly events: EventManager;

  constructor(config: ZKAegisConfig) {
    this.config = {
      network: config.network,
      rpcEndpoint: config.rpcEndpoint || NETWORK_ENDPOINTS[config.network],
      wallet: config.wallet || null,
      prover: config.prover || null,
      enableAnalytics: config.enableAnalytics ?? true,
      maxRetries: config.maxRetries ?? 3,
      timeout: config.timeout ?? 30000,
    };

    try {
      this.connection = new Connection(
        this.config.rpcEndpoint,
        {
          commitment: 'confirmed',
          confirmTransactionInitialTimeout: this.config.timeout,
        }
      );
    } catch (error) {
      throw new NetworkError('Failed to initialize Solana connection', { error });
    }

    this.events = new EventManager();
  }

  async healthCheck(): Promise<boolean> {
    try {
      const version = await this.connection.getVersion();
      return !!version;
    } catch (error) {
      return false;
    }
  }

  getNetworkEndpoint(): string {
    return this.config.rpcEndpoint;
  }

  getNetwork(): SolanaNetwork {
    return this.config.network;
  }
}
