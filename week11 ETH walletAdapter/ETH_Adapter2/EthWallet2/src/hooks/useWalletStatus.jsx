import { useAccount } from "wagmi";

export function useWalletStatus() {
  const { isConnected, address } = useAccount();
  // Add any custom logic here if needed
  return { isConnected, address };
}