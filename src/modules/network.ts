import { Connection, PublicKey, Transaction, SendOptions, Commitment } from '@solana/web3.js';
import type { SolanaNetwork } from '../types';
import { SDKContext } from '../core/context';
import { NetworkError } from '../core/errors';

export class NetworkModule {
  private context: SDKContext;
  private connection: Connection;

  constructor(context: SDKContext) {
    this.context = context;
    this.connection = context.connection;
  }

  async getBalance(address: string | PublicKey): Promise<number> {
    try {
      const pubkey = typeof address === 'string' ? new PublicKey(address) : address;
      const balance = await this.connection.getBalance(pubkey);
      return balance / 1e9;
    } catch (error) {
      throw new NetworkError('Failed to get balance', { error, address });
    }
  }

  async sendTransaction(
    transaction: Transaction,
    options?: SendOptions
  ): Promise<string> {
    if (!this.context.config.wallet || !this.context.config.wallet.publicKey) {
      throw new NetworkError('Wallet not connected');
    }

    try {
      const signedTx = await this.context.config.wallet.signTransaction(transaction);
      const signature = await this.connection.sendRawTransaction(
        signedTx.serialize(),
        options
      );
      return signature;
    } catch (error) {
      throw new NetworkError('Failed to send transaction', { error });
    }
  }

  async confirmTransaction(
    signature: string,
    commitment: Commitment = 'confirmed'
  ): Promise<boolean> {
    try {
      const confirmation = await this.connection.confirmTransaction(signature, commitment);
      return !confirmation.value.err;
    } catch (error) {
      throw new NetworkError('Failed to confirm transaction', { error, signature });
    }
  }

  async getRecentBlockhash(): Promise<string> {
    try {
      const { blockhash } = await this.connection.getLatestBlockhash();
      return blockhash;
    } catch (error) {
      throw new NetworkError('Failed to get recent blockhash', { error });
    }
  }

  async getSlot(): Promise<number> {
    try {
      return await this.connection.getSlot();
    } catch (error) {
      throw new NetworkError('Failed to get slot', { error });
    }
  }

  async getVersion(): Promise<any> {
    try {
      return await this.connection.getVersion();
    } catch (error) {
      throw new NetworkError('Failed to get version', { error });
    }
  }

  getConnection(): Connection {
    return this.connection;
  }

  getNetwork(): SolanaNetwork {
    return this.context.getNetwork();
  }

  getEndpoint(): string {
    return this.context.getNetworkEndpoint();
  }

  async healthCheck(): Promise<boolean> {
    return await this.context.healthCheck();
  }
}
