import { useWalletStatus } from './hooks/useWalletStatus';

export function WalletStatus() {
  const { address, isConnected } = useWalletStatus();

  return (
    <div>
      {isConnected ? (
        <span>Connected: {address}</span>
      ) : (
        <span>Not connected</span>
      )}
    </div>
  );
}