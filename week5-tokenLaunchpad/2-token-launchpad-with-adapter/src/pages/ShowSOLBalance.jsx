"use client";

import { useState, useEffect } from 'react';
import { useSolana } from '../hooks/useSolana';
import { useConnection } from '../hooks/useConnection';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';

export const ShowSOLBalance = () => {
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(false);
  const { wallet, connected, publicKey } = useSolana();
  const connection = useConnection();

  const fetchBalance = async () => {
    if (!connected || !publicKey) {
      setBalance(null);
      return;
    }

    try {
      setLoading(true);
      const balance = await connection.getBalance(publicKey);
      setBalance(balance / LAMPORTS_PER_SOL);
    } catch (error) {
      console.error('Error fetching balance:', error);
      setBalance(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalance();
    
    // Refresh balance every 10 seconds
    const interval = setInterval(fetchBalance, 10000);
    
    return () => clearInterval(interval);
  }, [connected, publicKey, connection]);

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">SOL Balance</h3>
      
      {!connected ? (
        <p className="text-gray-600">Please connect your wallet to see your balance</p>
      ) : (
        <div>
          {loading ? (
            <p className="text-gray-600">Loading...</p>
          ) : (
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {balance !== null ? balance.toFixed(4) : '---'} SOL
              </div>
              <button 
                onClick={fetchBalance}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
              >
                Refresh Balance
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
