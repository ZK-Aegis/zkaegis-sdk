import { PublicKey } from '@solana/web3.js';
import type { MixerPool, MixParams, Mix } from '../types';
import { SDKContext } from '../core/context';
import { MixerError, ValidationError } from '../core/errors';
import { randomBytes, randomHex } from '../utils/crypto';
import { z } from 'zod';
import bs58 from 'bs58';

const MixParamsSchema = z.object({
  amount: z.number().positive(),
  poolId: z.string(),
  delay: z.enum(['1h', '6h', '24h', '72h']),
  withdrawalAddress: z.string().min(32),
});

const DELAY_MS: Record<string, number> = {
  '1h': 3600000,
  '6h': 21600000,
  '24h': 86400000,
  '72h': 259200000,
};

export class MixerModule {
  private context: SDKContext;
  private pools: Map<string, MixerPool> = new Map();
  private activeMixes: Map<string, Mix> = new Map();
  private mixTimers: Map<string, { start: NodeJS.Timeout; ready: NodeJS.Timeout }> = new Map();

  constructor(context: SDKContext) {
    this.context = context;
    this.initializePools();
  }

  private initializePools(): void {
    const pools: MixerPool[] = [
      {
        poolId: 'pool_a',
        name: 'Pool A - Small',
        minAmount: 0.1,
        maxAmount: 1.0,
        liquidity: 1250.5,
        activeDeposits: 45,
        fee: 0.001,
      },
      {
        poolId: 'pool_b',
        name: 'Pool B - Medium',
        minAmount: 1.0,
        maxAmount: 10.0,
        liquidity: 8750.25,
        activeDeposits: 123,
        fee: 0.002,
      },
      {
        poolId: 'pool_c',
        name: 'Pool C - Large',
        minAmount: 10.0,
        maxAmount: 100.0,
        liquidity: 25000.0,
        activeDeposits: 67,
        fee: 0.005,
      },
    ];

    pools.forEach(pool => this.pools.set(pool.poolId, pool));
  }

  getPools(): MixerPool[] {
    return Array.from(this.pools.values());
  }

  getPool(poolId: string): MixerPool | undefined {
    return this.pools.get(poolId);
  }

  async startMix(params: MixParams): Promise<Mix> {
    const validated = MixParamsSchema.parse(params);

    const pool = this.pools.get(validated.poolId);
    if (!pool) {
      throw new MixerError('Pool not found', { poolId: validated.poolId });
    }

    if (validated.amount < pool.minAmount || validated.amount > pool.maxAmount) {
      throw new ValidationError(
        `Amount must be between ${pool.minAmount} and ${pool.maxAmount} SOL`,
        { amount: validated.amount, pool }
      );
    }

    try {
      new PublicKey(validated.withdrawalAddress);
    } catch {
      throw new ValidationError('Invalid withdrawal address', {
        address: validated.withdrawalAddress,
      });
    }

    const mixId = `mix_${randomHex(32)}`;
    const depositAddress = bs58.encode(randomBytes(32));
    const delayMs = DELAY_MS[validated.delay];

    const mix: Mix = {
      mixId,
      depositAddress,
      amount: validated.amount,
      poolId: validated.poolId,
      delay: validated.delay,
      withdrawalAddress: validated.withdrawalAddress,
      status: 'pending',
      createdAt: Date.now(),
      readyAt: Date.now() + delayMs,
    };

    this.activeMixes.set(mixId, mix);
    
    const startTimer = setTimeout(() => {
      const currentMix = this.activeMixes.get(mixId);
      if (currentMix && currentMix.status === 'pending') {
        currentMix.status = 'mixing';
        this.context.events.emit('mix:started', currentMix);
      }
    }, 100);

    const readyTimer = setTimeout(() => {
      const currentMix = this.activeMixes.get(mixId);
      if (currentMix && currentMix.status === 'mixing') {
        currentMix.status = 'ready';
        this.context.events.emit('mix:ready', currentMix);
      }
      this.mixTimers.delete(mixId);
    }, 5000);

    this.mixTimers.set(mixId, { start: startTimer, ready: readyTimer });

    this.context.events.emit('mix:started', mix);

    return mix;
  }

  async withdraw(mixId: string): Promise<{ success: boolean; txId: string }> {
    const mix = this.activeMixes.get(mixId);
    
    if (!mix) {
      throw new MixerError('Mix not found', { mixId });
    }

    if (mix.status !== 'ready') {
      throw new MixerError('Mix not ready for withdrawal', { mix });
    }

    await new Promise(resolve => setTimeout(resolve, 1000));

    mix.status = 'completed';
    mix.completedAt = Date.now();

    this.cancelMixTimers(mixId);

    const txId = `tx_${randomHex(32)}`;

    this.context.events.emit('mix:completed', { mix, txId });

    return { success: true, txId };
  }

  cancelMix(mixId: string): void {
    const mix = this.activeMixes.get(mixId);
    if (mix) {
      mix.status = 'failed';
      this.cancelMixTimers(mixId);
      this.activeMixes.delete(mixId);
    }
  }

  private cancelMixTimers(mixId: string): void {
    const timers = this.mixTimers.get(mixId);
    if (timers) {
      clearTimeout(timers.start);
      clearTimeout(timers.ready);
      this.mixTimers.delete(mixId);
    }
  }

  cleanup(): void {
    for (const [mixId] of this.mixTimers) {
      this.cancelMixTimers(mixId);
    }
    this.mixTimers.clear();
  }

  getMix(mixId: string): Mix | undefined {
    return this.activeMixes.get(mixId);
  }

  getActiveMixes(): Mix[] {
    return Array.from(this.activeMixes.values())
      .filter(mix => mix.status !== 'completed' && mix.status !== 'failed');
  }

  getAllMixes(): Mix[] {
    return Array.from(this.activeMixes.values());
  }
}
