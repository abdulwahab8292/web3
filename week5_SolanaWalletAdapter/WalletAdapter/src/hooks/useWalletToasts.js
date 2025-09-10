import { useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { toast } from 'react-toastify';

export const useWalletToasts = () => {
    const wallet = useWallet();

    useEffect(() => {
        if (wallet.connected && wallet.publicKey) {
            toast.success(`✅ Wallet connected: ${wallet.publicKey.toString().slice(0, 8)}...`, {
                position: "bottom-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    }, [wallet.connected, wallet.publicKey]);

    useEffect(() => {
        if (wallet.disconnecting) {
            toast.info('⏳ Disconnecting wallet...', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    }, [wallet.disconnecting]);

    useEffect(() => {
        if (wallet.connecting) {
            toast.info('🔄 Connecting wallet...', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    }, [wallet.connecting]);

    return wallet;
};
