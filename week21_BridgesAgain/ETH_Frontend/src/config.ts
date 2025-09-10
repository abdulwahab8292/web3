import { createConfig, http } from 'wagmi'
import { mainnet} from 'wagmi/chains'
import {injected} from 'wagmi/connectors'

export const config = createConfig({
  chains: [mainnet],
  connectors: [injected()],
  transports: {
    [mainnet.id]: http("https://eth-mainnet.g.alchemy.com/v2/p7bCVaEgpv6fEeg22Mdvs"),
  },
})