import { createContext, useContext, ReactNode } from 'react';
import { ZKAegisSDK } from '../index';

const ZKAegisContext = createContext<ZKAegisSDK | null>(null);

export interface ZKAegisProviderProps {
  sdk: ZKAegisSDK;
  children: ReactNode;
}

export function ZKAegisProvider({ sdk, children }: ZKAegisProviderProps) {
  return (
    <ZKAegisContext.Provider value={sdk}>
      {children}
    </ZKAegisContext.Provider>
  );
}

export function useZKAegisContext(): ZKAegisSDK {
  const context = useContext(ZKAegisContext);
  if (!context) {
    throw new Error('useZKAegisContext must be used within ZKAegisProvider');
  }
  return context;
}
