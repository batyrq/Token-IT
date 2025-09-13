

import { motion } from 'motion/react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Progress } from './ui/progress'
import { Badge } from './ui/badge'

export interface Project {
  id: string
  title: string
  description: string
  fundingGoal: number
  currentFunding: number
  pricePerToken: number
  category: string
  image?: string
  isOwned?: boolean
}

interface ProjectCardProps {
  project: Project
  onInvest?: (projectId: string) => void
  onClaim?: (projectId: string) => void
  variant?: 'marketplace' | 'portfolio'
}

export function ProjectCard({ 
  project, 
  onInvest, 
  onClaim, 
  variant = 'marketplace' 
}: ProjectCardProps) {
  const progressPercentage = (project.currentFunding / project.fundingGoal) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
        {project.image && (
          <div className="aspect-video relative overflow-hidden rounded-t-lg">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <CardHeader className="flex-shrink-0">
          <div className="flex items-start justify-between">
            <CardTitle className="line-clamp-2">{project.title}</CardTitle>
            <Badge variant="secondary">{project.category}</Badge>
          </div>
          <CardDescription className="line-clamp-3">
            {project.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-grow">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">Progress</span>
                <span className="text-sm font-medium">
                  {progressPercentage.toFixed(1)}%
                </span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Current Funding</p>
                <p className="font-medium">${project.currentFunding.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Goal</p>
                <p className="font-medium">${project.fundingGoal.toLocaleString()}</p>
              </div>
            </div>

            {variant === 'marketplace' && (
              <div>
                <p className="text-muted-foreground text-sm">Price per Token</p>
                <p className="font-medium">${project.pricePerToken}</p>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex-shrink-0">
          {variant === 'marketplace' ? (
            <Button 
              onClick={() => onInvest?.(project.id)}
              className="w-full"
              disabled={progressPercentage >= 100}
            >
              {progressPercentage >= 100 ? 'Fully Funded' : 'Invest Now'}
            </Button>
          ) : (
            <div className="w-full space-y-2">
              <Button 
                onClick={() => onClaim?.(project.id)}
                className="w-full"
                variant="outline"
              >
                Claim Revenue
              </Button>
              {project.isOwned && (
                <Badge variant="default" className="w-full justify-center">
                  You own tokens in this project
                </Badge>
              )}
            </div>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  )
}