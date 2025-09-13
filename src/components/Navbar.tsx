import { Link, useLocation } from 'react-router-dom'
import { WalletMultiButton } from './WalletButton'
import { Button } from './ui/button'
import { motion } from 'motion/react'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Marketplace', href: '/marketplace' },
  { name: 'Create Project', href: '/create-project' },
  { name: 'Portfolio', href: '/portfolio' },
]

export function Navbar() {
  const location = useLocation()
  const pathname = location.pathname

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-background border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">T</span>
              </div>
              <span className="text-xl font-semibold">Tokenize Ideas</span>
            </Link>
          </div>

          <div className="flex items-center space-x-8">
            <div className="hidden md:flex space-x-1">
              {navigation.map((item) => (
                <Link key={item.name} to={item.href}>
                  <Button
                    variant={pathname === item.href ? "default" : "ghost"}
                    className="relative"
                  >
                    {item.name}
                    {pathname === item.href && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-primary rounded-md -z-10"
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </Button>
                </Link>
              ))}
            </div>

            <div className="wallet-adapter-button-trigger">
              <WalletMultiButton />
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}