import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useMemo } from "react";

export const useSolana = () => {
    const { connection } = useConnection();
    const { 
        publicKey, 
        connected, 
        connect, 
        disconnect, 
        signTransaction, 
        sendTransaction,
        connecting,
        disconnecting,
        select,
        wallet,
        wallets,
        signAllTransactions
    } = useWallet();
    
    // Add some debugging
    useMemo(() => {
        console.log('Solana Wallet State:', {
            connected,
            publicKey: publicKey?.toString(),
            wallet: wallet?.adapter?.name,
            availableWallets: wallets.map(w => w.adapter.name)
        });
    }, [connected, publicKey, wallet, wallets]);
    
    return { 
        connection, 
        publicKey, 
        connected, 
        connect, 
        disconnect, 
        signTransaction, 
        sendTransaction,
        connecting,
        disconnecting,
        select,
        wallet,
        wallets,
        signAllTransactions
    };
};

export default useSolana;