import { useState, useEffect, useRef } from 'react'
import { useWallet } from './WalletProviders'
import { Button } from './ui/button'
import { Wallet, LogOut, Loader2 } from 'lucide-react'
import { Card, CardContent } from './ui/card'

export function WalletMultiButton() {
  const { connected, connecting, publicKey, connect, disconnect } = useWallet()
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  if (connected && publicKey) {
    return (
      <div className="relative" ref={dropdownRef}>
        <Button
          onClick={() => setShowDropdown(!showDropdown)}
          variant="outline"
          className="min-w-[140px] justify-between"
        >
          <Wallet className="w-4 h-4 mr-2" />
          {publicKey.toString().slice(0, 8)}...
        </Button>
        
        {showDropdown && (
          <Card className="absolute top-full right-0 mt-2 w-48 z-50 shadow-lg">
            <CardContent className="p-2">
              <Button
                onClick={() => {
                  disconnect()
                  setShowDropdown(false)
                }}
                variant="ghost"
                className="w-full justify-start"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Disconnect
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  return (
    <Button
      onClick={connect}
      disabled={connecting}
      className="min-w-[140px]"
    >
      {connecting ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          Connecting...
        </>
      ) : (
        <>
          <Wallet className="w-4 h-4 mr-2" />
          Connect Wallet
        </>
      )}
    </Button>
  )
}