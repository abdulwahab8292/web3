import './App.css'
import { createPublicClient, http, formatEther } from 'viem'
import { mainnet } from 'viem/chains'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'

const queryClient = new QueryClient()

const client = createPublicClient({
  chain: mainnet,
  transport: http(),
})

async function getBalance() {
  const balance = await client.getBalance({
    address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
  })
  return formatEther(balance)
}

function useBalance() {
  return useQuery({
    queryKey: ['balance'],
    queryFn: getBalance,
    refetchInterval: 5000, // Refetch every 5 seconds
  })
}

function GetBalance() {
  const { data: balance, isLoading, isError, error } = useBalance()

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error: {error.message}</div>

  return (
    <div>
      <h2>ETH Balance</h2>
      <p>{balance} ETH</p>
    </div>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <GetBalance />
    </QueryClientProvider>
  )
}

export default App
