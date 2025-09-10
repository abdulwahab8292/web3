import * as React from 'react'
import { useConnect } from 'wagmi'

export function WalletConnector() {
    const { connectors, connect } = useConnect()
    // connectors will be an array
    // [{name: 'MetaMask', id: 'injected'}, {name: 'WalletConnect', id: 'walletConnect'}]
    return (
        <>
            {connectors.map((connector) => (
                // We are iterating over each connector and try to connect with that respective connector
                <button key={connector.id} onClick={() => connect({ connector })}>
                    {connector.name}
                </button>
            ))}
        </>
    )
}

export default WalletConnector;