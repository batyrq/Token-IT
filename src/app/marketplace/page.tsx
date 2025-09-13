

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Navbar } from '../../components/Navbar'
import { ProjectCard, Project } from '../../components/ProjectCard'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card'
import { investInProject, validateWalletConnection } from '../../utils/solana'
import { useWallet } from '../../components/WalletProviders'
import { Search, Filter } from 'lucide-react'
import { toast } from 'sonner@2.0.3'

// Mock data for demonstration
const mockProjects: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Healthcare Assistant',
    description: 'Revolutionary AI assistant that helps doctors diagnose diseases faster and more accurately using machine learning algorithms.',
    fundingGoal: 500000,
    currentFunding: 325000,
    pricePerToken: 10,
    category: 'AI/Healthcare',
    image: 'https://images.unsplash.com/photo-1625314887424-9f190599bd56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwcm9ib3R8ZW58MXx8fHwxNzU3NzIxMDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '2',
    title: 'Sustainable Solar Farm Network',
    description: 'Building a network of community-owned solar farms to provide clean energy and passive income to token holders.',
    fundingGoal: 1000000,
    currentFunding: 750000,
    pricePerToken: 25,
    category: 'Clean Energy',
    image: 'https://images.unsplash.com/photo-1628206554160-63e8c921e398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyZW5ld2FibGUlMjBlbmVyZ3klMjBzb2xhcnxlbnwxfHx8fDE3NTc3MTI3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '3',
    title: 'Next-Gen Food Delivery Platform',
    description: 'Decentralized food delivery platform that connects local restaurants with customers using blockchain technology.',
    fundingGoal: 250000,
    currentFunding: 125000,
    pricePerToken: 5,
    category: 'Food Tech',
    image: 'https://images.unsplash.com/photo-1590097520752-3258327b7548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwdGVjaG5vbG9neSUyMGlubm92YXRpb258ZW58MXx8fHwxNzU3NzUzOTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '4',
    title: 'VR Education Platform',
    description: 'Immersive virtual reality platform for online education, making learning more engaging and accessible.',
    fundingGoal: 800000,
    currentFunding: 320000,
    pricePerToken: 15,
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1590097520752-3258327b7548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwdGVjaG5vbG9neSUyMGlubm92YXRpb258ZW58MXx8fHwxNzU3NzUzOTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '5',
    title: 'Blockchain Gaming Studio',
    description: 'Studio developing play-to-earn games with NFT integration and player-owned economies.',
    fundingGoal: 600000,
    currentFunding: 480000,
    pricePerToken: 20,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1590097520752-3258327b7548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwdGVjaG5vbG9neSUyMGlubm92YXRpb258ZW58MXx8fHwxNzU3NzUzOTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '6',
    title: 'Smart Agriculture IoT System',
    description: 'IoT-based system for smart farming that optimizes crop yields and reduces water usage.',
    fundingGoal: 400000,
    currentFunding: 200000,
    pricePerToken: 8,
    category: 'Agriculture',
    image: 'https://images.unsplash.com/photo-1590097520752-3258327b7548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwdGVjaG5vbG9neSUyMGlubm92YXRpb258ZW58MXx8fHwxNzU3NzUzOTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
]

const categories = [
  'All Categories',
  'AI/Healthcare',
  'Clean Energy', 
  'Food Tech',
  'Education',
  'Gaming',
  'Agriculture'
]

export default function Marketplace() {
  const { publicKey } = useWallet()
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(mockProjects)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [isLoading, setIsLoading] = useState(false)

  // Filter projects based on search term and category
  useEffect(() => {
    let filtered = projects

    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'All Categories') {
      filtered = filtered.filter(project => project.category === selectedCategory)
    }

    setFilteredProjects(filtered)
  }, [projects, searchTerm, selectedCategory])

  const handleInvest = async (projectId: string) => {
    if (!validateWalletConnection(publicKey?.toString() || null)) {
      return
    }

    setIsLoading(true)
    try {
      // In a real app, you'd show an investment modal here
      const investmentAmount = 1 // Example: 1 SOL
      await investInProject(projectId, investmentAmount)
      
      // Update the project's funding in the UI
      setProjects(prev => prev.map(project => 
        project.id === projectId 
          ? { ...project, currentFunding: project.currentFunding + (investmentAmount * 50) } // Example conversion
          : project
      ))
    } catch (error) {
      console.error('Investment failed:', error)
    } finally {
      setIsLoading(false)
    }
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
          <h1 className="text-3xl font-bold mb-2">Project Marketplace</h1>
          <p className="text-muted-foreground">
            Discover and invest in innovative projects from entrepreneurs around the world.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Search & Filter
              </CardTitle>
              <CardDescription>
                Find projects that match your interests and investment goals.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {filteredProjects.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <h3 className="text-xl font-semibold mb-2">No projects found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search terms or filters.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <ProjectCard
                    project={project}
                    onInvest={handleInvest}
                    variant="marketplace"
                  />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Total Projects</CardTitle>
              <p className="text-2xl font-bold">{projects.length}</p>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Total Funding</CardTitle>
              <p className="text-2xl font-bold">
                ${projects.reduce((sum, p) => sum + p.currentFunding, 0).toLocaleString()}
              </p>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Active Categories</CardTitle>
              <p className="text-2xl font-bold">{categories.length - 1}</p>
            </CardHeader>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}