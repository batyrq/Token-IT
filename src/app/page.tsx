

import { motion } from 'motion/react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Navbar } from '../components/Navbar'
import { useWallet } from '../components/WalletProviders'
import { WalletMultiButton } from '../components/WalletButton'
import { Link } from 'react-router-dom'
import { Coins, TrendingUp, Users, Shield } from 'lucide-react'

const features = [
  {
    icon: Coins,
    title: 'Tokenize Projects',
    description: 'Transform your innovative ideas into tradeable tokens and raise funds from a global community of investors.'
  },
  {
    icon: TrendingUp,
    title: 'Invest & Earn',
    description: 'Discover promising projects and earn returns as they grow and generate revenue.'
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Join a community of entrepreneurs and investors building the future together.'
  },
  {
    icon: Shield,
    title: 'Secure & Transparent',
    description: 'Built on Solana blockchain for maximum security, transparency, and low transaction costs.'
  }
]

export default function Home() {
  const { connected } = useWallet()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Tokenize Your Ideas
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Transform innovative projects into investment opportunities. 
                Connect entrepreneurs with investors on the Solana blockchain.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              {connected ? (
                <Link to="/marketplace">
                  <Button size="lg" className="text-lg px-8 py-6">
                    Explore Projects
                  </Button>
                </Link>
              ) : (
                <div className="wallet-adapter-button-trigger">
                  <WalletMultiButton />
                </div>
              )}
              
              <Link to="/create-project">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  Create Project
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Choose Tokenize Ideas?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Democratizing access to early-stage investments and project funding through blockchain technology.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader className="text-center pb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <feature.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-center">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Whether you're an entrepreneur with the next big idea or an investor looking for opportunities, 
                Tokenize Ideas has something for you.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/create-project">
                  <Button size="lg" className="text-lg px-8 py-6">
                    Launch Your Project
                  </Button>
                </Link>
                <Link to="/marketplace">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                    Browse Investments
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}