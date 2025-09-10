'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  TrendingUp, 
  Users, 
  Calendar,
  CheckCircle,
  Clock,
  AlertTriangle,
  BarChart3,
  Activity,
  Folder,
  Target,
  Zap,
  RefreshCw
} from 'lucide-react'
import { useRouter } from 'next/navigation'

interface Note {
  id: number | string
  title: string
  content: string | null
  priority: string
  status: string
  deadline?: string | null
  tags: string[] | null
  createdAt: string
  updatedAt: string
}

const Dashboard = () => {
  const router = useRouter()
  const [recentProjects, setRecentProjects] = useState<Note[]>([])
  const [allNotes, setAllNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    fetchProjects()
    
    // Auto-refresh when user returns to tab/window
    const handleFocus = () => {
      fetchProjects(true)
    }
    
    window.addEventListener('focus', handleFocus)
    
    return () => {
      window.removeEventListener('focus', handleFocus)
    }
  }, [])

  const fetchProjects = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true)
    }
    
    try {
      const response = await fetch('/api/notes')
      if (response.ok) {
        const data = await response.json()
        // Handle new API response format
        let notes = []
        if (data.success && data.notes) {
          notes = data.notes
        } else if (Array.isArray(data)) {
          notes = data
        }
        // Store all notes for stats calculation
        setAllNotes(notes)
        // Get only the 3 most recent projects
        setRecentProjects(notes.slice(0, 3))
      } else {
        console.error('Failed to fetch projects')
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const handleRefresh = () => {
    fetchProjects(true)
  }

  // Calculate stats based on all notes data
  const totalProjects = allNotes.length
  const completedProjects = allNotes.filter(p => p.status === 'completed').length
  const inProgressProjects = allNotes.filter(p => p.status === 'in_progress').length
  const completionRate = totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0

  const stats = [
    {
      title: "Total Projects",
      value: totalProjects.toString(),
      change: totalProjects === 0 ? "Create your first project" : `${totalProjects} total`,
      icon: Folder,
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950"
    },
    {
      title: "In Progress",
      value: inProgressProjects.toString(),
      change: inProgressProjects === 0 ? "No active projects" : `${inProgressProjects} active`,
      icon: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950"
    },
    {
      title: "Completed",
      value: completedProjects.toString(),
      change: completedProjects === 0 ? "No completed yet" : `${completedProjects} finished`,
      icon: Users,
      color: "text-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-950"
    },
    {
      title: "Completion Rate",
      value: `${completionRate}%`,
      change: totalProjects === 0 ? "Start creating projects" : `${completionRate}% completed`,
      icon: Target,
      color: "text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-950"
    }
  ]

  const recentActivity = [
    {
      id: 1,
      action: "Task completed",
      description: "Homepage design mockup finished",
      time: "2 hours ago",
      user: "Sarah Chen"
    },
    {
      id: 2,
      action: "Project updated",
      description: "Mobile App Development milestone reached",
      time: "4 hours ago",
      user: "Mike Johnson"
    },
    {
      id: 3,
      action: "New task assigned",
      description: "SEO optimization task assigned to team",
      time: "6 hours ago",
      user: "Alex Rodriguez"
    },
    {
      id: 4,
      action: "Comment added",
      description: "Feedback provided on marketing materials",
      time: "8 hours ago",
      user: "Emma Wilson"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'Planning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'Review': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'Completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-500'
      case 'Medium': return 'text-yellow-500'
      case 'Low': return 'text-green-500'
      default: return 'text-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back! Here's what's happening with your projects.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
              <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </Button>
            <Button variant="outline" onClick={() => router.push('/chat')}>
              <Zap className="w-4 h-4 mr-2" />
              AI Assistant
            </Button>
            <Button onClick={() => router.push('/notes')}>
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Projects */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Recent Projects
                </CardTitle>
                <CardDescription>
                  Your active projects and their progress
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentProjects.length > 0 ? (
                  <>
                    {recentProjects.map((project) => (
                      <div 
                        key={project.id} 
                        className="border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() => router.push(`/notes/${project.id}`)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">{project.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge className={getStatusColor(project.status)}>
                                {project.status.replace('_', ' ')}
                              </Badge>
                              <AlertTriangle className={`w-4 h-4 ${getPriorityColor(project.priority)}`} />
                              <span className="text-sm text-muted-foreground">{project.priority} Priority</span>
                            </div>
                          </div>
                          <div className="text-right text-sm text-muted-foreground">
                            <div className="flex items-center gap-1 mb-1">
                              <Calendar className="w-3 h-3" />
                              {project.deadline 
                                ? new Date(project.deadline).toLocaleDateString()
                                : 'No deadline'
                              }
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              1 member
                            </div>
                          </div>
                        </div>
                        
                        {/* Content Preview */}
                        {project.content && (
                          <div className="space-y-2">
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {project.content}
                            </p>
                          </div>
                        )}
                        
                        {/* Tags */}
                        {project.tags && project.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {project.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {project.tags.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{project.tags.length - 3}
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                    <Button variant="outline" className="w-full mt-4" onClick={() => router.push('/notes')}>
                      View All Projects
                    </Button>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                      <Folder className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-2">No Projects Yet</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Get started by creating your first project
                    </p>
                    <Button onClick={() => router.push('/notes/create')}>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Project
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => router.push('/notes/create')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Project
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => router.push('/chat')}>
                  <Zap className="w-4 h-4 mr-2" />
                  Ask AI Assistant
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => router.push('/calendar')}>
                  <Calendar className="w-4 h-4 mr-2" />
                  View Calendar
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => router.push('/settings')}>
                  <Users className="w-4 h-4 mr-2" />
                  Manage Team
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Activity
                </CardTitle>
                <CardDescription>
                  Latest updates from your team
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <div className="flex-1 space-y-1">
                      <div className="text-sm">
                        <span className="font-medium">{activity.action}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {activity.description}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {activity.time} • {activity.user}
                      </div>
                    </div>
                  </div>
                ))}
                
                <Button variant="ghost" className="w-full mt-4">
                  View All Activity
                </Button>
              </CardContent>
            </Card>

            {/* Performance Insight */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  This Week's Insight
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentProjects.length > 0 ? (
                    <>
                      <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-medium text-green-800 dark:text-green-200">Great Progress!</span>
                        </div>
                        <p className="text-xs text-green-700 dark:text-green-300">
                          Your team completed tasks this week. Keep up the good work!
                        </p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-800 dark:text-blue-200">Upcoming Deadlines</span>
                        </div>
                        <p className="text-xs text-blue-700 dark:text-blue-300">
                          Check your project deadlines and stay on track!
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg border border-yellow-200 dark:border-yellow-800">
                      <div className="flex items-center gap-2 mb-1">
                        <Zap className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">Getting Started</span>
                      </div>
                      <p className="text-xs text-yellow-700 dark:text-yellow-300">
                        Create your first project to start tracking your progress and get AI-powered insights!
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

