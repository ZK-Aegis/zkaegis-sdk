import { useState, useEffect } from 'react';
import { useZKAegisContext } from './ZKAegisProvider';
import type { WalletAdapter } from '../types';

export function useWallet() {
  const sdk = useZKAegisContext();
  const [connected, setConnected] = useState(sdk.wallet.connected);
  const [publicKey, setPublicKey] = useState(sdk.wallet.publicKey);

  useEffect(() => {
    const unsubConnect = sdk.on('wallet:connected', () => {
      setConnected(true);
      setPublicKey(sdk.wallet.publicKey);
    });

    const unsubDisconnect = sdk.on('wallet:disconnected', () => {
      setConnected(false);
      setPublicKey(null);
    });

    return () => {
      unsubConnect();
      unsubDisconnect();
    };
  }, [sdk]);

  const connect = async (adapter?: WalletAdapter) => {
    await sdk.wallet.connect(adapter);
  };

  const disconnect = async () => {
    await sdk.wallet.disconnect();
  };

  return {
    connected,
    publicKey,
    address: publicKey?.toString() || null,
    connect,
    disconnect,
  };
}
