import { useDisconnect, WagmiProvider, useAccount } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { config } from './config'
import { WalletOptions } from './WalletOptions';
import { AllowUSDT } from './AllowUSDT';
// import { TotalSupply } from './TotalSupply';
// import { CheckBalance } from './CheckBalance';

const client = new QueryClient();

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={client}>
        <InnerApp />
        {/* //<TotalSupply/>
        <CheckBalance/> */}
        <AllowUSDT/>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

function InnerApp() {
  const { address } = useAccount();
  const { disconnect } = useDisconnect();

  return !address ? (
    <WalletOptions />
  ) : ( 
    <div>{address}<button onClick={() => disconnect()}>Disconnect</button></div>

  )
}

export default App;
