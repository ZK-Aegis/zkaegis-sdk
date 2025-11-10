import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useZKAegisContext } from './ZKAegisProvider';
import type { ZKProofParams, ZKProof } from '../types';

export function useZKProof() {
  const sdk = useZKAegisContext();
  const queryClient = useQueryClient();

  const generateProof = useMutation({
    mutationFn: (params: ZKProofParams) => sdk.zkProof.generate(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['zkproofs'] });
    },
  });

  const { data: proofs = [], isLoading } = useQuery({
    queryKey: ['zkproofs'],
    queryFn: () => sdk.zkProof.getAllProofs(),
  });

  const { data: recentProofs = [] } = useQuery({
    queryKey: ['zkproofs', 'recent'],
    queryFn: () => sdk.zkProof.getRecentProofs(10),
  });

  const verifyProof = async (proof: ZKProof) => {
    return await sdk.zkProof.verify(proof);
  };

  return {
    generateProof: generateProof.mutateAsync,
    isGenerating: generateProof.isPending,
    proofs,
    recentProofs,
    isLoading,
    verifyProof,
  };
}
