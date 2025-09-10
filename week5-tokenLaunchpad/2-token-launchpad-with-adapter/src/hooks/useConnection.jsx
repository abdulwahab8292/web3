import { useMemo } from 'react';
import { Connection, clusterApiUrl } from '@solana/web3.js';

export const useConnection = (cluster = "devnet") => {
  const connection = useMemo(() => {
    return new Connection(clusterApiUrl(cluster), 'confirmed');
  }, [cluster]);

  return connection;
};
