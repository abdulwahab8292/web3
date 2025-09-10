import { useConnect } from 'wagmi'
import type { Connector } from 'wagmi'

export function WalletOptions() {
  const { connectors, connect } = useConnect()

  return connectors.map((connector: Connector) => (
    <button key={connector.uid} onClick={() => connect({ connector })} style={{display: "flex"}}>
      {connector.name}
    </button>
  ))
}
