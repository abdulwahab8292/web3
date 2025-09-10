import { useRef } from "react";
import { useRecoilState } from "recoil";
import { AddressAtom } from "../state/AddressAtom";
import { useWalletStatus } from "../hooks/useWalletStatus";
import { useSendTransaction } from "wagmi";
import { parseEther } from "viem";

function EthSend() {
    const [address, setAddress] = useRecoilState(AddressAtom);
    const { isConnected } = useWalletStatus();
    const { data: hash, sendTransaction } = useSendTransaction();
    const amountRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const amountValue = amountRef.current?.value;
        if (!amountValue) return;

        const amount = parseEther(amountValue);
        await sendTransaction({ to: address, value: amount });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="address">Address</label>
                <input
                    id="address"
                    type="text"
                    name="address"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    disabled={!isConnected}
                />
            </div>
            <div>
                <label htmlFor="amount">Ethereum</label>
                <input
                    id="amount"
                    type="number"
                    name="amount"
                    step="any"
                    min="0"
                    ref={amountRef}
                    disabled={!isConnected}
                />
            </div>
            <button type="submit" disabled={!isConnected}>
                Send
            </button>
            {!isConnected && (
                <div>
                    Please connect your wallet to send ETH.
                </div>
            )}
        </form>
    );
}

export default EthSend;