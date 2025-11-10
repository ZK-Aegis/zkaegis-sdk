import type { ZKProofParams, ZKProof, ProverBackend } from '../types';
import { SDKContext } from '../core/context';
import { ProofError, ValidationError } from '../core/errors';
import { randomHex } from '../utils/crypto';
import { z } from 'zod';

const ProofParamsSchema = z.object({
  amount: z.number().positive(),
  recipient: z.string().min(32),
  nonce: z.string().optional(),
  metadata: z.record(z.any()).optional(),
});

export class ZKProofModule {
  private context: SDKContext;
  private prover: ProverBackend;
  private proofHistory: Map<string, ZKProof> = new Map();

  constructor(context: SDKContext, prover?: ProverBackend) {
    this.context = context;
    this.prover = prover || this.createMockProver();
  }

  async generate(params: ZKProofParams): Promise<ZKProof> {
    const validated = ProofParamsSchema.parse(params);

    try {
      const proof = await this.prover.generateProof(validated);
      this.proofHistory.set(proof.proofId, proof);
      
      this.context.events.emit('proof:generated', proof);
      
      return proof;
    } catch (error) {
      throw new ProofError('Failed to generate proof', { error, params });
    }
  }

  async verify(proof: ZKProof): Promise<boolean> {
    try {
      const verified = await this.prover.verifyProof(proof);
      
      if (verified) {
        this.context.events.emit('proof:verified', proof);
      }
      
      return verified;
    } catch (error) {
      throw new ProofError('Failed to verify proof', { error, proof });
    }
  }

  getProof(proofId: string): ZKProof | undefined {
    return this.proofHistory.get(proofId);
  }

  getAllProofs(): ZKProof[] {
    return Array.from(this.proofHistory.values());
  }

  getRecentProofs(limit: number = 10): ZKProof[] {
    return this.getAllProofs()
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
  }

  private createMockProver(): ProverBackend {
    return {
      name: 'MockProver',
      type: 'mock',
      
      async generateProof(params: ZKProofParams): Promise<ZKProof> {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const proofId = `proof_${randomHex(32)}`;
        const transactionId = `tx_${randomHex(32)}`;
        const proofHash = randomHex(64);
        
        return {
          proofId,
          transactionId,
          amount: params.amount,
          recipient: params.recipient,
          proofHash,
          timestamp: Date.now(),
          verified: true,
          signature: randomHex(128),
        };
      },
      
      async verifyProof(proof: ZKProof): Promise<boolean> {
        await new Promise(resolve => setTimeout(resolve, 500));
        return proof.verified === true;
      },
    };
  }
}
