

import { createContext, useContext, useState, ReactNode } from 'react'
import { toast } from 'sonner@2.0.3'

// Mock wallet context for demo purposes
interface WalletContextType {
  connected: boolean
  connecting: boolean
  publicKey: { toString: () => string } | null
  connect: () => Promise<void>
  disconnect: () => Promise<void>
}

const WalletContext = createContext<WalletContextType>({
  connected: false,
  connecting: false,
  publicKey: null,
  connect: async () => {},
  disconnect: async () => {},
})

export function useWallet() {
  return useContext(WalletContext)
}

export function WalletProviders({ children }: { children: ReactNode }) {
  const [connected, setConnected] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [publicKey, setPublicKey] = useState<{ toString: () => string } | null>(null)

  const connect = async () => {
    try {
      setConnecting(true)
      // Simulate wallet connection
      await new Promise(resolve => setTimeout(resolve, 1000))
      setConnected(true)
      setPublicKey({ toString: () => 'DemoWallet123abc456def789' })
      toast.success('Wallet connected successfully!')
    } catch (error) {
      toast.error('Failed to connect wallet')
    } finally {
      setConnecting(false)
    }
  }

  const disconnect = async () => {
    try {
      setConnected(false)
      setPublicKey(null)
      toast.success('Wallet disconnected')
    } catch (error) {
      toast.error('Failed to disconnect wallet')
    }
  }

  const value: WalletContextType = {
    connected,
    connecting,
    publicKey,
    connect,
    disconnect,
  }

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  )
}