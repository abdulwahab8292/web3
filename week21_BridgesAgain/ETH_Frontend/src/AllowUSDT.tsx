import * as React from "react";
import { useWriteContract } from "wagmi";
import type { Address } from "viem";

export function AllowUSDT() {
  const { data: hash, writeContract, isPending, error } = useWriteContract();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      await writeContract({
        address: "0xdAC17F958D2ee523a2206206994597C13D831ec7" as Address, // ✅ USDT address
        abi: [
          {
            name: "approve",
            type: "function",
            stateMutability: "nonpayable",
            inputs: [
              { name: "_spender", type: "address" },
              { name: "_value", type: "uint256" },
            ],
            outputs: [],
          },
        ],
        functionName: "approve",
        args: [
          "0xdAC17F958D2ee523a2206206994597C13D831ec7" as Address, 
          BigInt(1000000) // ✅ Amount (USDT uses 6 decimals → 1000 = 0.001 USDT)
        ],
      });
    } catch (err) {
      console.error("Transaction failed", err);
    }
  }

  return (
    <form onSubmit={submit}>
      <button type="submit" disabled={isPending}>
        {isPending ? "Approving..." : "Approve USDT"}
      </button>

      {hash && <p>Tx Hash: {hash}</p>}
      {error && <p style={{ color: "red" }}>Error: {(error as Error).message}</p>}
    </form>
  );
}
