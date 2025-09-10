import './App.css'
import { TokenLaunchpad } from './pages/TokenLaunchpad';
// wallet adapter imports
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import {
    WalletModalProvider,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import '@solana/wallet-adapter-react-ui/styles.css';
import { Heading } from './components/Heading';
import { MainLayout } from './layouts/MainLayout';

function App() {
  return (
      <ConnectionProvider endpoint={"https://api.devnet.solana.com"}>
        <WalletProvider wallets={[]} autoConnect>
            <WalletModalProvider>
              <MainLayout/>
                

              {/* <TokenLaunchpad></TokenLaunchpad> */}
            </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
  )
}

export default App
