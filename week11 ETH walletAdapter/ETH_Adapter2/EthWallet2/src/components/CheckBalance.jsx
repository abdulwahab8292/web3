import { useWalletStatus } from "../hooks/useWalletStatus";
import { useBalance } from "wagmi";

export function checkBalance() {
  const { address } = useWalletStatus();
  const { data: balance } = useBalance({
    address,
    watch: true,
  });

  return (
    <>
      <div>
        <span>Balance: {balance ? balance.toString() : "Loading..."}</span>
      </div>
    </>
  );
}