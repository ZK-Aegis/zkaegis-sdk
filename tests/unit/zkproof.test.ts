import { describe, it, expect, beforeEach } from 'vitest';
import { ZKAegisSDK } from '../../src';
import type { ZKProofParams } from '../../src/types';

describe('ZK Proof Module', () => {
  let sdk: ZKAegisSDK;

  beforeEach(() => {
    sdk = new ZKAegisSDK({
      network: 'devnet',
      enableAnalytics: false,
    });
  });

  describe('Proof Generation', () => {
    it('should generate a valid proof', async () => {
      const params: ZKProofParams = {
        amount: 1.5,
        recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
      };

      const proof = await sdk.zkProof.generate(params);

      expect(proof).toBeDefined();
      expect(proof.proofId).toBeDefined();
      expect(proof.transactionId).toBeDefined();
      expect(proof.amount).toBe(params.amount);
      expect(proof.recipient).toBe(params.recipient);
      expect(proof.proofHash).toBeDefined();
      expect(proof.verified).toBe(true);
    });

    it('should throw error for invalid amount', async () => {
      const params: ZKProofParams = {
        amount: -1,
        recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
      };

      await expect(sdk.zkProof.generate(params)).rejects.toThrow();
    });

    it('should store proof in history', async () => {
      const params: ZKProofParams = {
        amount: 2.0,
        recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
      };

      const proof = await sdk.zkProof.generate(params);
      const retrieved = sdk.zkProof.getProof(proof.proofId);

      expect(retrieved).toEqual(proof);
    });
  });

  describe('Proof Verification', () => {
    it('should verify a valid proof', async () => {
      const params: ZKProofParams = {
        amount: 1.0,
        recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
      };

      const proof = await sdk.zkProof.generate(params);
      const isValid = await sdk.zkProof.verify(proof);

      expect(isValid).toBe(true);
    });
  });

  describe('Proof History', () => {
    it('should return all proofs', async () => {
      await sdk.zkProof.generate({
        amount: 1.0,
        recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
      });

      await sdk.zkProof.generate({
        amount: 2.0,
        recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
      });

      const proofs = sdk.zkProof.getAllProofs();
      expect(proofs).toHaveLength(2);
    });

    it('should return recent proofs with limit', async () => {
      for (let i = 0; i < 5; i++) {
        await sdk.zkProof.generate({
          amount: i + 1,
          recipient: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
        });
      }

      const recent = sdk.zkProof.getRecentProofs(3);
      expect(recent).toHaveLength(3);
    });
  });
});
