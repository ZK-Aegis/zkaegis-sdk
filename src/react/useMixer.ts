import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useZKAegisContext } from './ZKAegisProvider';
import type { MixParams } from '../types';

export function useMixer() {
  const sdk = useZKAegisContext();
  const queryClient = useQueryClient();

  const { data: pools = [], isLoading: poolsLoading } = useQuery({
    queryKey: ['mixer', 'pools'],
    queryFn: () => sdk.mixer.getPools(),
  });

  const { data: activeMixes = [], isLoading: mixesLoading } = useQuery({
    queryKey: ['mixer', 'active'],
    queryFn: () => sdk.mixer.getActiveMixes(),
    refetchInterval: 5000,
  });

  const startMix = useMutation({
    mutationFn: (params: MixParams) => sdk.mixer.startMix(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mixer', 'active'] });
    },
  });

  const withdraw = useMutation({
    mutationFn: (mixId: string) => sdk.mixer.withdraw(mixId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mixer', 'active'] });
    },
  });

  return {
    pools,
    poolsLoading,
    activeMixes,
    mixesLoading,
    startMix: startMix.mutateAsync,
    withdraw: withdraw.mutateAsync,
    isStarting: startMix.isPending,
    isWithdrawing: withdraw.isPending,
  };
}
