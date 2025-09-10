import { useReadContract } from "wagmi";

export const TotalSupply = () => {
  const { data, isLoading, error } = useReadContract({
    address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    abi: [
      {
        name: "totalSupply",
        type: "function",
        stateMutability: "view",
        inputs: [],
        outputs: [{ type: "uint256" }],
      },
    ],
    functionName: "totalSupply",
  });

  // Convert BigInt to human-readable USDT supply (6 decimals)
  const supply =
    data !== undefined ? Number(data) / 10 ** 6 : null;

  return (
    <div>
      {isLoading && <div>Loading…</div>}
      {error && <div>Error: {error?.message}</div>}
      {supply !== null && <div>Total Supply: {supply.toLocaleString()} USDT</div>}
    </div>
  );
};
