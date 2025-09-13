import { useState } from 'react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { Navbar } from '../../components/Navbar'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Textarea } from '../../components/ui/textarea'
import { Label } from '../../components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select'
import { registerProject, validateWalletConnection } from '../../utils/solana'
import { useWallet } from '../../components/WalletProviders'
import { Loader2, Upload, DollarSign } from 'lucide-react'
import { toast } from 'sonner@2.0.3'

const categories = [
  'AI/Healthcare',
  'Clean Energy',
  'Food Tech',
  'Education',
  'Gaming',
  'Agriculture',
  'Fintech',
  'E-commerce',
  'Social Media',
  'SaaS',
  'Other'
]

interface ProjectForm {
  title: string
  description: string
  fundingGoal: string
  category: string
  tokenPrice: string
  projectImage: string
}

export default function CreateProject() {
  const { publicKey } = useWallet()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<ProjectForm>({
    title: '',
    description: '',
    fundingGoal: '',
    category: '',
    tokenPrice: '',
    projectImage: ''
  })

  const handleInputChange = (field: keyof ProjectForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateWalletConnection(publicKey?.toString() || null)) {
      return
    }

    // Validate form
    if (!formData.title || !formData.description || !formData.fundingGoal || !formData.category) {
      toast.error('Please fill in all required fields.')
      return
    }

    const fundingGoal = parseFloat(formData.fundingGoal)
    if (isNaN(fundingGoal) || fundingGoal <= 0) {
      toast.error('Please enter a valid funding goal.')
      return
    }

    setIsLoading(true)
    try {
      const projectData = {
        title: formData.title,
        description: formData.description,
        fundingGoal: fundingGoal,
        category: formData.category
      }

      const projectId = await registerProject(projectData)
      
      toast.success('Project created successfully! Redirecting to marketplace...')
      
      setTimeout(() => {
        navigate('/marketplace')
      }, 2000)
      
    } catch (error) {
      console.error('Failed to create project:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Create New Project</h1>
          <p className="text-muted-foreground">
            Transform your innovative idea into a tokenized investment opportunity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Project Details</CardTitle>
              <CardDescription>
                Provide information about your project to attract potential investors.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Project Title */}
                <div className="space-y-2">
                  <Label htmlFor="title">Project Title *</Label>
                  <Input
                    id="title"
                    placeholder="Enter your project title"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    required
                  />
                </div>

                {/* Project Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Project Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your project, its goals, and how it will generate returns for investors..."
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={6}
                    required
                  />
                </div>

                {/* Category and Funding Goal Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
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

                  <div className="space-y-2">
                    <Label htmlFor="fundingGoal">Funding Goal (USD) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="fundingGoal"
                        type="number"
                        placeholder="100000"
                        value={formData.fundingGoal}
                        onChange={(e) => handleInputChange('fundingGoal', e.target.value)}
                        className="pl-10"
                        min="1"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Token Price */}
                <div className="space-y-2">
                  <Label htmlFor="tokenPrice">Token Price (USD)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="tokenPrice"
                      type="number"
                      placeholder="10"
                      value={formData.tokenPrice}
                      onChange={(e) => handleInputChange('tokenPrice', e.target.value)}
                      className="pl-10"
                      min="0.01"
                      step="0.01"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Optional: Set a custom token price. If not set, it will be calculated automatically.
                  </p>
                </div>

                {/* Project Image */}
                <div className="space-y-2">
                  <Label htmlFor="projectImage">Project Image URL</Label>
                  <div className="relative">
                    <Upload className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="projectImage"
                      type="url"
                      placeholder="https://example.com/image.jpg"
                      value={formData.projectImage}
                      onChange={(e) => handleInputChange('projectImage', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Optional: Add an image URL to make your project more appealing to investors.
                  </p>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-6">
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating Project...
                      </>
                    ) : (
                      'Create Project'
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(-1)}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Information Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <Card>
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  <h3 className="font-semibold mb-2">Submit Project</h3>
                  <p className="text-sm text-muted-foreground">
                    Fill out the form with your project details and funding goals.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary font-bold">2</span>
                  </div>
                  <h3 className="font-semibold mb-2">Get Listed</h3>
                  <p className="text-sm text-muted-foreground">
                    Your project gets tokenized and listed on the marketplace.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary font-bold">3</span>
                  </div>
                  <h3 className="font-semibold mb-2">Raise Funds</h3>
                  <p className="text-sm text-muted-foreground">
                    Investors can purchase tokens and help fund your project.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}