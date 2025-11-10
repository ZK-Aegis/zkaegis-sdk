import { PublicKey, Transaction } from '@solana/web3.js';
import type { WalletAdapter } from '../types';
import { SDKContext } from '../core/context';
import { WalletError } from '../core/errors';

export class WalletModule {
  private context: SDKContext;
  private adapter: WalletAdapter | null = null;

  constructor(context: SDKContext) {
    this.context = context;
    this.adapter = context.config.wallet || null;
  }

  async connect(adapter?: WalletAdapter): Promise<void> {
    const walletToConnect = adapter || this.adapter;

    if (!walletToConnect) {
      throw new WalletError('No wallet adapter provided');
    }

    try {
      await walletToConnect.connect();
      this.adapter = walletToConnect;
      this.context.config.wallet = walletToConnect;
      this.context.events.emit('wallet:connected', {
        publicKey: walletToConnect.publicKey?.toString(),
      });
    } catch (error) {
      throw new WalletError('Failed to connect wallet', { error });
    }
  }

  async disconnect(): Promise<void> {
    if (!this.adapter) {
      throw new WalletError('No wallet connected');
    }

    try {
      await this.adapter.disconnect();
      this.context.events.emit('wallet:disconnected', {});
      this.adapter = null;
    } catch (error) {
      throw new WalletError('Failed to disconnect wallet', { error });
    }
  }

  async signTransaction(transaction: Transaction): Promise<Transaction> {
    if (!this.adapter || !this.adapter.connected) {
      throw new WalletError('Wallet not connected');
    }

    try {
      return await this.adapter.signTransaction(transaction);
    } catch (error) {
      throw new WalletError('Failed to sign transaction', { error });
    }
  }

  async signAllTransactions(transactions: Transaction[]): Promise<Transaction[]> {
    if (!this.adapter || !this.adapter.connected) {
      throw new WalletError('Wallet not connected');
    }

    try {
      return await this.adapter.signAllTransactions(transactions);
    } catch (error) {
      throw new WalletError('Failed to sign transactions', { error });
    }
  }

  async signMessage(message: Uint8Array): Promise<Uint8Array> {
    if (!this.adapter || !this.adapter.connected) {
      throw new WalletError('Wallet not connected');
    }

    try {
      return await this.adapter.signMessage(message);
    } catch (error) {
      throw new WalletError('Failed to sign message', { error });
    }
  }

  get publicKey(): PublicKey | null {
    return this.adapter?.publicKey || null;
  }

  get connected(): boolean {
    return this.adapter?.connected || false;
  }

  getAdapter(): WalletAdapter | null {
    return this.adapter;
  }

  setAdapter(adapter: WalletAdapter): void {
    this.adapter = adapter;
    this.context.config.wallet = adapter;
  }
}
