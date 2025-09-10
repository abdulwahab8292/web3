// CheckBalance.tsx
import React from "react";
import { useAccount, useReadContract } from "wagmi";
import { formatUnits, type Address } from "viem";


export const CheckBalance: React.FC = () => {
  const { address, isConnected } = useAccount();

  const { data, isLoading, error } = useReadContract({
    address: "0xdAC17F958D2ee523a2206206994597C13D831ec7", // USDT contract
    abi: [
      {
        name: "balanceOf",
        type: "function",
        stateMutability: "view",
        inputs: [{ name: "account", type: "address" }],
        outputs: [{ type: "uint256" }],
      },
    ],
    functionName: "balanceOf",
    args: [address?.toString() as Address],
    query: {
      enabled: Boolean(address), // ✅ correct place for enabled
    },
  });

  if (!isConnected) {
    return <div>Please connect your wallet.</div>;
  }

  if (isLoading) {
    return <div>Fetching balance…</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  // Convert BigInt to readable balance (USDT has 6 decimals)
  const balance = data ? formatUnits(data as bigint, 6) : "0";

  return (
    <div>
      <p>Balance: {balance} USDT</p>
    </div>
  );
};
