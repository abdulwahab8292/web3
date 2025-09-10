import React, { FC, useMemo, useEffect } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { UnsafeBurnerWalletAdapter } from '@solana/wallet-adapter-wallets';
import {
    WalletModalProvider,
    WalletDisconnectButton,
    WalletMultiButton,
    WalletConnectButton
} from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import '@solana/wallet-adapter-react-ui/styles.css';
import Airdrop from './components/Airdrop';
import { useWalletToasts } from './hooks/useWalletToasts';

function AppContent() {
    useWalletToasts(); // This will handle wallet connection/disconnection toasts

    return (
        <div className="min-h-screen bg-gray-50" style={{
            backgroundImage: `
              linear-gradient(rgba(0, 0, 0, 0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 0, 0, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
        }}>
            <div className="w-full max-w-4xl mx-auto text-center pt-8 pb-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        🪂 Solana Wallet Adapter
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Connect your wallet and request SOL airdrops
                    </p>
                </div>

                {/* Wallet Buttons Container */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                    <WalletMultiButton className="!bg-blue-600 hover:!bg-blue-700 !text-white !font-medium !px-6 !py-3 !rounded-lg !shadow-lg" />
                    <WalletDisconnectButton className="!bg-red-600 hover:!bg-red-700 !text-white !font-medium !px-6 !py-3 !rounded-lg !shadow-lg !border-red-600" />
                </div>

                {/* Airdrop Component */}
                <div className="flex justify-center">
                    <Airdrop />
                </div>
            </div>
        </div>
    );
}

function App() {
    return (
        <ConnectionProvider endpoint={"https://api.devnet.solana.com"}>
            <WalletProvider wallets={[]} autoconnect>
                <WalletModalProvider>
                    <AppContent />
                    <ToastContainer 
                        position="top-right"
                        autoClose={4000}
                        hideProgressBar={false}
                        newestOnTop={false}
                        closeOnClick
                        rtl={false}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                        theme="light"
                    />
                </WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
    )
}

export default App
