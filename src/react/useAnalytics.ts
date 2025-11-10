import { useQuery } from '@tanstack/react-query';
import { useZKAegisContext } from './ZKAegisProvider';

export function useAnalytics() {
  const sdk = useZKAegisContext();

  const { data: metrics, isLoading } = useQuery({
    queryKey: ['analytics', 'metrics'],
    queryFn: () => sdk.analytics.getMetrics(),
    refetchInterval: 10000,
  });

  const { data: activity = [] } = useQuery({
    queryKey: ['analytics', 'activity'],
    queryFn: () => sdk.analytics.getActivity(50),
    refetchInterval: 5000,
  });

  const { data: breakdown } = useQuery({
    queryKey: ['analytics', 'breakdown'],
    queryFn: () => sdk.analytics.getPrivacyBreakdown(),
    refetchInterval: 10000,
  });

  return {
    metrics,
    activity,
    breakdown,
    isLoading,
    privacyScore: metrics?.privacyScore || 0,
  };
}
