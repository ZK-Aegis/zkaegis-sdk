import { useState, useEffect } from 'react';
import { useZKAegisContext } from './ZKAegisProvider';
import type { ZKAegisConfig } from '../types';

export function useZKAegis() {
  const sdk = useZKAegisContext();
  const [isHealthy, setIsHealthy] = useState<boolean | null>(null);
  const [config, setConfig] = useState<Required<ZKAegisConfig>>(sdk.getConfig());

  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    const healthy = await sdk.healthCheck();
    setIsHealthy(healthy);
  };

  return {
    sdk,
    config,
    isHealthy,
    checkHealth,
    version: sdk.getVersion(),
  };
}
