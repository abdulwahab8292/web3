import React, { useState } from 'react';
import { WalletDisconnectButton, WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useSolana } from './hooks/useSolana';
import { CreateToken } from './components/CreateToken';

function App() {
  const { publicKey } = useSolana();
  const [showFullAddress, setShowFullAddress] = useState(false);
  
  const truncateAddress = (address) => {
    if (!address) return '';
    return `${address.toString().slice(0, 4)}...${address.toString().slice(-4)}`;
  };

  const getDisplayAddress = (address) => {
    if (!address) return '';
    return showFullAddress ? address.toString() : truncateAddress(address);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 gradient-text">
          Token Launch Pad
        </h1>
        
        <div className="space-y-8">
          {/* Wallet Connection Card */}
          <div className="floating-card glow-border p-8">
            <div className="flex justify-center items-center space-x-6 mb-8">
              <WalletMultiButton className="hover-button bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-medium shadow-lg"/>
              <WalletDisconnectButton className="hover-button bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white px-8 py-4 rounded-xl font-medium shadow-lg"/>
            </div>
            
            <div className="text-center">
              <p className="text-gray-600 mb-4 text-lg font-medium">Wallet Status:</p>
              <div className={`inline-flex items-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                publicKey 
                  ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border border-green-200 shadow-lg' 
                  : 'bg-gradient-to-r from-red-100 to-pink-100 text-red-800 border border-red-200 shadow-lg'
              }`}>
                <div className={`w-3 h-3 rounded-full mr-3 transition-all duration-300 ${
                  publicKey ? 'bg-green-500 shadow-lg' : 'bg-red-500 shadow-lg'
                }`}></div>
                {publicKey ? "Wallet Connected" : "Connect Your Wallet"}
              </div>
              
              {publicKey && (
                <div className="mt-8">
                  <p className="text-gray-600 text-sm mb-3 font-medium">Wallet Address:</p>
                  <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl border border-gray-200 shadow-inner">
                    <p className="text-lg font-mono text-blue-600 break-all flex-1 mr-4">
                      {getDisplayAddress(publicKey)}
                    </p>
                    <button
                      onClick={() => setShowFullAddress(!showFullAddress)}
                      className="hover-button px-4 py-2 bg-gradient-to-r from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 text-gray-700 rounded-lg text-sm font-medium shadow-md"
                    >
                      {showFullAddress ? "Short" : "Full"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Create Token Component */}
          <div className="floating-card glow-border">
            <CreateToken />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
