

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Navbar } from '../../components/Navbar'
import { ProjectCard, Project } from '../../components/ProjectCard'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import { claimRevenue, getUserInvestments, validateWalletConnection } from '../../utils/solana'
import { useWallet } from '../../components/WalletProviders'
import { TrendingUp, DollarSign, PieChart, Activity } from 'lucide-react'
import { toast } from 'sonner@2.0.3'

// Mock data for user's investments
const mockUserInvestments: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Healthcare Assistant',
    description: 'Revolutionary AI assistant that helps doctors diagnose diseases faster and more accurately.',
    fundingGoal: 500000,
    currentFunding: 325000,
    pricePerToken: 10,
    category: 'AI/Healthcare',
    isOwned: true,
    image: 'https://images.unsplash.com/photo-1625314887424-9f190599bd56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwcm9ib3R8ZW58MXx8fHwxNzU3NzIxMDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '2',
    title: 'Sustainable Solar Farm Network',
    description: 'Building a network of community-owned solar farms to provide clean energy and passive income.',
    fundingGoal: 1000000,
    currentFunding: 750000,
    pricePerToken: 25,
    category: 'Clean Energy',
    isOwned: true,
    image: 'https://images.unsplash.com/photo-1628206554160-63e8c921e398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyZW5ld2FibGUlMjBlbmVyZ3klMjBzb2xhcnxlbnwxfHx8fDE3NTc3MTI3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '5',
    title: 'Blockchain Gaming Studio',
    description: 'Studio developing play-to-earn games with NFT integration and player-owned economies.',
    fundingGoal: 600000,
    currentFunding: 480000,
    pricePerToken: 20,
    category: 'Gaming',
    isOwned: true,
    image: 'https://images.unsplash.com/photo-1590097520752-3258327b7548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwdGVjaG5vbG9neSUyMGlubm92YXRpb258ZW58MXx8fHwxNzU3NzUzOTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
]

interface PortfolioStats {
  totalInvestment: number
  totalValue: number
  totalReturns: number
  activeInvestments: number
}

export default function Portfolio() {
  const { publicKey } = useWallet()
  const [userProjects, setUserProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [stats, setStats] = useState<PortfolioStats>({
    totalInvestment: 7500,
    totalValue: 8250,
    totalReturns: 750,
    activeInvestments: 3
  })

  useEffect(() => {
    // Load user's investments when wallet is connected
    if (publicKey) {
      setUserProjects(mockUserInvestments)
    } else {
      setUserProjects([])
    }
  }, [publicKey])

  const handleClaimRevenue = async (projectId: string) => {
    if (!validateWalletConnection(publicKey?.toString() || null)) {
      return
    }

    setIsLoading(true)
    try {
      const revenue = await claimRevenue(projectId)
      
      // Update stats with claimed revenue
      setStats(prev => ({
        ...prev,
        totalReturns: prev.totalReturns + revenue,
        totalValue: prev.totalValue + revenue
      }))
      
    } catch (error) {
      console.error('Failed to claim revenue:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!publicKey) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="text-center py-12">
            <CardContent>
              <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
              <p className="text-muted-foreground">
                Please connect your wallet to view your investment portfolio.
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Investment Portfolio</h1>
          <p className="text-muted-foreground">
            Track your investments and claim returns from your tokenized projects.
          </p>
        </motion.div>

        {/* Portfolio Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Investment</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalInvestment.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Across {stats.activeInvestments} projects
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalValue.toLocaleString()}</div>
              <p className="text-xs text-green-600">
                +{((stats.totalValue / stats.totalInvestment - 1) * 100).toFixed(1)}% overall
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Returns</CardTitle>
              <PieChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                +${stats.totalReturns.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Lifetime earnings
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Investments</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeInvestments}</div>
              <p className="text-xs text-muted-foreground">
                Currently earning
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Portfolio Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="investments" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="investments">My Investments</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="investments" className="space-y-6">
              {userProjects.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <h3 className="text-xl font-semibold mb-2">No Investments Yet</h3>
                    <p className="text-muted-foreground mb-6">
                      Start building your portfolio by investing in innovative projects.
                    </p>
                    <Button asChild>
                      <a href="/marketplace">Browse Projects</a>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <ProjectCard
                        project={project}
                        onClaim={handleClaimRevenue}
                        variant="portfolio"
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Investment Distribution</CardTitle>
                    <CardDescription>
                      Your investments across different categories
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {['AI/Healthcare', 'Clean Energy', 'Gaming'].map((category, index) => {
                        const percentages = [40, 35, 25]
                        return (
                          <div key={category} className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline">{category}</Badge>
                            </div>
                            <span className="font-medium">{percentages[index]}%</span>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                    <CardDescription>
                      How your investments are performing
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Best Performer</span>
                        <div className="text-right">
                          <p className="font-medium">Solar Farm Network</p>
                          <p className="text-green-600 text-sm">+15.2%</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Total ROI</span>
                        <span className="font-medium text-green-600">+10.0%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Avg. Holding Period</span>
                        <span className="font-medium">45 days</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  )
}