import { useWallet } from "@solana/wallet-adapter-react";

export const useSolana = () => {
  const wallet = useWallet();

  return {
    publicKey: wallet?.publicKey,
    connected: wallet?.connected,
    wallet,
    connect: wallet?.connect,
    disconnect: wallet?.disconnect,
    sendTransaction: wallet?.sendTransaction
  };
};
