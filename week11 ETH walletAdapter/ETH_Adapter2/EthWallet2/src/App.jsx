import { QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import EthSend from './components/EthSend'
import { queryClient, config } from './config'
import WalletConnector from './components/WalletConnector'
import {WalletStatus} from './components/WalletStatus'

function App() {
  return (
   <WagmiProvider config={config} className="mt-10">
     <QueryClientProvider client={queryClient}>
      <WalletStatus />
      <WalletConnector/>
      <EthSend />
    </QueryClientProvider>
   </WagmiProvider>
  )
}

export default App