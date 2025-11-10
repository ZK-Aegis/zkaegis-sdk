import { describe, it, expect, beforeEach } from 'vitest';
import { ZKAegisSDK } from '../../src';

describe('SDK Integration Tests', () => {
  let sdk: ZKAegisSDK;

  beforeEach(() => {
    sdk = new ZKAegisSDK({
      network: 'devnet',
      enableAnalytics: true,
    });
  });

  it('should initialize SDK successfully', () => {
    expect(sdk).toBeDefined();
    expect(sdk.zkProof).toBeDefined();
    expect(sdk.mixer).toBeDefined();
    expect(sdk.network).toBeDefined();
    expect(sdk.wallet).toBeDefined();
    expect(sdk.analytics).toBeDefined();
    expect(sdk.agent).toBeDefined();
  });

  it('should return correct version', () => {
    expect(sdk.getVersion()).toBe('0.1.0');
  });

  it('should emit events correctly', async () => {
    let eventFired = false;

    sdk.on('proof:generated', () => {
      eventFired = true;
    });

    await sdk.zkProof.generate({
      amount: 1.0,
      recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
    });

    expect(eventFired).toBe(true);
  });

  it('should update analytics after proof generation', async () => {
    const beforeMetrics = sdk.analytics.getMetrics();
    expect(beforeMetrics.totalProofs).toBe(0);

    await sdk.zkProof.generate({
      amount: 1.0,
      recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
    });

    const afterMetrics = sdk.analytics.getMetrics();
    expect(afterMetrics.totalProofs).toBe(1);
    expect(afterMetrics.privateTxCount).toBe(1);
  });

  it('should complete full proof-to-mix flow', async () => {
    const proof = await sdk.zkProof.generate({
      amount: 1.0,
      recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
    });

    expect(proof.verified).toBe(true);

    const mix = await sdk.mixer.startMix({
      amount: 1.0,
      poolId: 'pool_a',
      delay: '6h',
      withdrawalAddress: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
    });

    expect(mix.status).toBe('pending');

    const metrics = sdk.analytics.getMetrics();
    expect(metrics.totalProofs).toBe(1);
    expect(metrics.privacyScore).toBeGreaterThan(0);
  });
});
