import React, { useRef, useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { toast } from 'react-toastify';

function Airdrop() {
    const wallet = useWallet();
    const { connection } = useConnection();
    const amountRef = useRef();
    const [isLoading, setIsLoading] = useState(false);

    async function sendAirdropToUser() {
        if (!wallet.connected || !wallet.publicKey) {
            toast.error("Please connect your wallet first.");
            return;
        }
        const amount = Number(amountRef.current.value);
        if (amount <= 0 || amount > 2) {
            toast.error("Please enter a valid amount (max 2 SOL).");
            return;
        }
        setIsLoading(true);
        try {
            const signature = await connection.requestAirdrop(wallet.publicKey, amount * 1e9);
            await connection.confirmTransaction(signature);
            toast.success("Airdrop successful! 🎉");
            amountRef.current.value = "";
        } catch (error) {
            console.error("Airdrop failed:", error);
            toast.error("Airdrop failed. Please check your connection and try again.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="max-w-4xl mx-auto mt-8 p-4 bg-white border-2 border-gray-300 rounded-lg shadow-2xl" style={{
            backgroundImage: `
              linear-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 0, 0, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px'
        }}>
            {/* Main container with outline */}
            <div className="space-y-2">
                {/* Wallet Status Box */}
                <div className="p-4 border-2 border-blue-500 rounded-lg shadow-lg -mx-2">
                    <h3 className="text-lg font-semibold text-blue-800 mb-2">Wallet Status</h3>
                    <div className="text-center">
                        {wallet.connected ? (
                            <div className="text-green-700 font-medium">
                                ✅ Wallet Connected: {wallet.publicKey?.toString().slice(0, 8)}...
                            </div>
                        ) : (
                            <div className="text-red-700 font-medium">
                                ❌ Connect Wallet First
                            </div>
                        )}
                    </div>
                </div>

                {/* Airdrop Functionality Box */}
                <div className="p-4 px-12 border-2 border-purple-500 rounded-lg shadow-lg -mx-2">
                    <h2 className="text-2xl font-bold mb-6 text-purple-800 text-center">
                        🪂 Solana Airdrop
                    </h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Amount (max 2 SOL)
                            </label>
                            <input
                                type="number"
                                placeholder="Enter SOL amount"
                                ref={amountRef}
                                step="0.1"
                                min="0"
                                max="2"
                                className="p-3 border-2 border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                            />
                        </div>
                        <button
                            onClick={sendAirdropToUser}
                            disabled={isLoading || !wallet.connected}
                            className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-all duration-200 ${
                                isLoading || !wallet.connected
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-purple-600 hover:bg-purple-700 hover:shadow-lg'
                            }`}
                        >
                            {isLoading ? (
                                <span>Processing... ⏳</span>
                            ) : !wallet.connected ? (
                                <span>Connect Wallet First</span>
                            ) : (
                                <span>Request Airdrop 🚀</span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Airdrop;