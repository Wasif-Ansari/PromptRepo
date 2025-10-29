'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Users,
  BarChart3,
  Settings,
  Filter,
  Download,
  Upload,
  RefreshCw,
  MoreHorizontal,
  Calendar,
  Star,
  Heart,
  TrendingUp
} from 'lucide-react'
import { motion } from 'framer-motion'

interface Prompt {
  id: string
  title: string
  description: string
  content: string
  tags: string[]
  public: boolean
  views: number
  rating: number
  createdAt: string
  updatedAt: string
  user: {
    id: string
    name: string
    email: string
    image?: string
  }
  category: {
    id: string
    name: string
    color: string
    icon: string
  }
  _count: {
    favorites: number
    ratings: number
  }
}

interface User {
  id: string
  name: string
  email: string
  image?: string
  role: string
  createdAt: string
  _count: {
    prompts: number
    favorites: number
  }
}

interface Category {
  id: string
  name: string
  description: string
  color: string
  icon: string
  _count: {
    prompts: number
  }
}

interface AdminStats {
  totalPrompts: number
  totalUsers: number
  totalCategories: number
  totalViews: number
  avgRating: number
  todayPrompts: number
}

export default function AdminPage() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedPrompts, setSelectedPrompts] = useState<string[]>([])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [promptsRes, usersRes, categoriesRes, statsRes] = await Promise.all([
        fetch('/api/admin/prompts'),
        fetch('/api/admin/users'),
        fetch('/api/categories'),
        fetch('/api/admin/stats')
      ])

      if (promptsRes.ok) {
        const promptsData = await promptsRes.json()
        setPrompts(promptsData.prompts || [])
      }

      if (usersRes.ok) {
        const usersData = await usersRes.json()
        setUsers(usersData.users || [])
      }

      if (categoriesRes.ok) {
        const categoriesData = await categoriesRes.json()
        setCategories(categoriesData.categories || [])
      }

      if (statsRes.ok) {
        const statsData = await statsRes.json()
        setStats(statsData)
      }
    } catch (error) {
      console.error('Error fetching admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePrompt = async (promptId: string) => {
    if (!confirm('Are you sure you want to delete this prompt?')) return

    try {
      const response = await fetch(`/api/prompts/${promptId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setPrompts(prompts.filter(p => p.id !== promptId))
        alert('Prompt deleted successfully')
      } else {
        alert('Failed to delete prompt')
      }
    } catch (error) {
      console.error('Error deleting prompt:', error)
      alert('Error deleting prompt')
    }
  }

  const handleBulkDelete = async () => {
    if (selectedPrompts.length === 0) return
    if (!confirm(`Are you sure you want to delete ${selectedPrompts.length} prompts?`)) return

    try {
      const deletePromises = selectedPrompts.map(id => 
        fetch(`/api/prompts/${id}`, { method: 'DELETE' })
      )
      
      await Promise.all(deletePromises)
      setPrompts(prompts.filter(p => !selectedPrompts.includes(p.id)))
      setSelectedPrompts([])
      alert('Prompts deleted successfully')
    } catch (error) {
      console.error('Error deleting prompts:', error)
      alert('Error deleting prompts')
    }
  }

  const togglePromptSelection = (promptId: string) => {
    setSelectedPrompts(prev => 
      prev.includes(promptId) 
        ? prev.filter(id => id !== promptId)
        : [...prev, promptId]
    )
  }

  const filteredPrompts = prompts.filter(prompt => {
    const matchesSearch = prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prompt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prompt.user.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || prompt.category.id === selectedCategory
    return matchesSearch && matchesCategory
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-500/10 to-purple-500/10 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-4">
                  Admin Dashboard
                </h1>
                <p className="text-gray-300 text-lg">
                  Manage prompts, users, and platform analytics
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Button
                  onClick={fetchData}
                  variant="outline"
                  className="border-white/20"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
                <Button className="bg-gradient-to-r from-green-500 to-blue-500">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Prompt
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <TabsList className="glass-card p-1">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="prompts">Prompts</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                <Card className="glass-card border-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <BarChart3 className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-400">Total Prompts</p>
                        <p className="text-2xl font-bold text-white">{stats?.totalPrompts || 0}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card border-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-green-500/20 rounded-lg">
                        <Users className="w-6 h-6 text-green-400" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-400">Total Users</p>
                        <p className="text-2xl font-bold text-white">{stats?.totalUsers || 0}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card border-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-purple-500/20 rounded-lg">
                        <Settings className="w-6 h-6 text-purple-400" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-400">Categories</p>
                        <p className="text-2xl font-bold text-white">{stats?.totalCategories || 0}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card border-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-yellow-500/20 rounded-lg">
                        <Eye className="w-6 h-6 text-yellow-400" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-400">Total Views</p>
                        <p className="text-2xl font-bold text-white">{stats?.totalViews || 0}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card border-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-pink-500/20 rounded-lg">
                        <Star className="w-6 h-6 text-pink-400" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-400">Avg Rating</p>
                        <p className="text-2xl font-bold text-white">{stats?.avgRating?.toFixed(1) || '0.0'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card border-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-cyan-500/20 rounded-lg">
                        <TrendingUp className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-400">Today</p>
                        <p className="text-2xl font-bold text-white">{stats?.todayPrompts || 0}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Recent Prompts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {prompts.slice(0, 5).map((prompt) => (
                      <div key={prompt.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={prompt.user.image} />
                            <AvatarFallback>{prompt.user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="text-white font-medium">{prompt.title}</h4>
                            <p className="text-sm text-gray-400">by {prompt.user.name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{prompt.category.name}</Badge>
                          <span className="text-sm text-gray-400">{formatDate(prompt.createdAt)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Prompts Tab */}
            <TabsContent value="prompts" className="space-y-6">
              {/* Filters and Search */}
              <Card className="glass-card border-white/10">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          placeholder="Search prompts..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 glass-card border-white/20 text-white"
                        />
                      </div>
                    </div>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="px-3 py-2 glass-card border-white/20 rounded-md text-white bg-transparent"
                    >
                      <option value="">All Categories</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id} className="bg-gray-800">
                          {category.name}
                        </option>
                      ))}
                    </select>
                    {selectedPrompts.length > 0 && (
                      <Button
                        onClick={handleBulkDelete}
                        variant="destructive"
                        className="bg-red-500 hover:bg-red-600"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Selected ({selectedPrompts.length})
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Prompts Table */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">All Prompts ({filteredPrompts.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">
                            <input
                              type="checkbox"
                              checked={selectedPrompts.length === filteredPrompts.length}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedPrompts(filteredPrompts.map(p => p.id))
                                } else {
                                  setSelectedPrompts([])
                                }
                              }}
                            />
                          </th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Title</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Author</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Category</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Views</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Rating</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Created</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPrompts.map((prompt) => (
                          <motion.tr
                            key={prompt.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="border-b border-white/5 hover:bg-white/5 transition-colors"
                          >
                            <td className="py-3 px-4">
                              <input
                                type="checkbox"
                                checked={selectedPrompts.includes(prompt.id)}
                                onChange={() => togglePromptSelection(prompt.id)}
                              />
                            </td>
                            <td className="py-3 px-4">
                              <div>
                                <h4 className="text-white font-medium">{prompt.title}</h4>
                                <p className="text-sm text-gray-400 line-clamp-1">{prompt.description}</p>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <Avatar className="w-6 h-6">
                                  <AvatarImage src={prompt.user.image} />
                                  <AvatarFallback className="text-xs">{prompt.user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span className="text-white text-sm">{prompt.user.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <Badge 
                                variant="secondary"
                                style={{ backgroundColor: prompt.category.color + '20', color: prompt.category.color }}
                              >
                                {prompt.category.name}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-1 text-gray-300">
                                <Eye className="w-3 h-3" />
                                <span className="text-sm">{prompt.views}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-1 text-gray-300">
                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm">{prompt.rating.toFixed(1)}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <Badge variant={prompt.public ? "default" : "secondary"}>
                                {prompt.public ? "Public" : "Private"}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-sm text-gray-400">{formatDate(prompt.createdAt)}</span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => window.open(`/prompts/${prompt.id}`, '_blank')}
                                >
                                  <Eye className="w-3 h-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => window.open(`/admin/prompts/${prompt.id}/edit`, '_blank')}
                                >
                                  <Edit className="w-3 h-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleDeletePrompt(prompt.id)}
                                  className="text-red-400 hover:text-red-300"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-6">
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">All Users ({users.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">User</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Email</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Role</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Prompts</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Joined</th>
                          <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user) => (
                          <tr key={user.id} className="border-b border-white/5 hover:bg-white/5">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <Avatar>
                                  <AvatarImage src={user.image} />
                                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span className="text-white font-medium">{user.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-gray-300">{user.email}</td>
                            <td className="py-3 px-4">
                              <Badge variant={user.role === 'admin' ? "default" : "secondary"}>
                                {user.role}
                              </Badge>
                            </td>
                            <td className="py-3 px-4 text-gray-300">{user._count.prompts}</td>
                            <td className="py-3 px-4 text-gray-400">{formatDate(user.createdAt)}</td>
                            <td className="py-3 px-4">
                              <Button size="sm" variant="ghost">
                                <MoreHorizontal className="w-3 h-3" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Categories Tab */}
            <TabsContent value="categories" className="space-y-6">
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white">Categories ({categories.length})</CardTitle>
                    <Button className="bg-gradient-to-r from-green-500 to-blue-500">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Category
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categories.map((category) => (
                      <Card key={category.id} className="glass-card border-white/10">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: category.color }}
                              />
                              <h4 className="text-white font-medium">{category.name}</h4>
                            </div>
                            <Button size="sm" variant="ghost">
                              <Edit className="w-3 h-3" />
                            </Button>
                          </div>
                          <p className="text-gray-400 text-sm mb-3">{category.description}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-400">Prompts: {category._count.prompts}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Platform Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">Analytics Coming Soon</h3>
                    <p className="text-gray-400">Detailed analytics and charts will be available here.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
