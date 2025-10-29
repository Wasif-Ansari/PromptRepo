'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Save, X, Plus, Trash2, Eye } from 'lucide-react'

interface Category {
  id: string
  name: string
  description: string
  color: string
  icon: string
}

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
}

export default function AdminEditPromptPage() {
  const params = useParams()
  const router = useRouter()
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    categoryId: '',
    tags: [] as string[],
    public: true
  })
  const [newTag, setNewTag] = useState('')
  const [previewMode, setPreviewMode] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [promptRes, categoriesRes] = await Promise.all([
          fetch(`/api/prompts/${params.id}`),
          fetch('/api/categories')
        ])

        if (promptRes.ok) {
          const promptData = await promptRes.json()
          console.log('Admin edit - fetched prompt data:', promptData)
          setPrompt(promptData)
          setFormData({
            title: promptData.title,
            description: promptData.description,
            content: promptData.content,
            categoryId: promptData.category?.id || '',
            tags: promptData.tags || [],
            public: promptData.public
          })
        } else {
          console.error('Failed to fetch prompt:', promptRes.status)
        }

        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json()
          setCategories(categoriesData.categories || [])
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchData()
    }
  }, [params.id])

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch(`/api/prompts/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        alert('Prompt updated successfully!')
        router.push('/admin')
      } else {
        alert('Failed to update prompt')
      }
    } catch (error) {
      console.error('Error updating prompt:', error)
      alert('Error updating prompt')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this prompt? This action cannot be undone.')) {
      return
    }

    try {
      const response = await fetch(`/api/prompts/${params.id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        alert('Prompt deleted successfully!')
        router.push('/admin')
      } else {
        alert('Failed to delete prompt')
      }
    } catch (error) {
      console.error('Error deleting prompt:', error)
      alert('Error deleting prompt')
    }
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, newTag.trim()]
      })
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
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

  if (!prompt) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Prompt Not Found</h1>
            <Button onClick={() => router.push('/admin')} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Admin
            </Button>
          </div>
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
        <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push('/admin')}
                    className="text-gray-400 hover:text-white"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Admin
                  </Button>
                  <Badge 
                    className="px-3 py-1"
                    style={{ backgroundColor: prompt.category.color + '20', color: prompt.category.color }}
                  >
                    {prompt.category.name}
                  </Badge>
                </div>
                
                <h1 className="text-4xl font-bold text-white mb-4">
                  Edit Prompt
                </h1>
                
                <p className="text-gray-300 text-lg">
                  Modify prompt details, content, and settings
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => window.open(`/prompts/${prompt.id}`, '_blank')}
                  className="border-white/20"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  className="bg-red-500 hover:bg-red-600"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="title" className="text-white">Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter prompt title"
                      className="mt-1 glass-card border-white/20 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-white">Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe what this prompt does"
                      className="mt-1 glass-card border-white/20 text-white"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="category" className="text-white">Category *</Label>
                    <Select 
                      value={formData.categoryId} 
                      onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
                    >
                      <SelectTrigger className="mt-1 glass-card border-white/20 text-white">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent className="glass-card border-white/20">
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Prompt Content */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white">Prompt Content</CardTitle>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setPreviewMode(!previewMode)}
                      className="border-white/20"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      {previewMode ? 'Edit' : 'Preview'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs value={previewMode ? 'preview' : 'edit'} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 glass-card">
                      <TabsTrigger value="edit" onClick={() => setPreviewMode(false)}>Edit</TabsTrigger>
                      <TabsTrigger value="preview" onClick={() => setPreviewMode(true)}>Preview</TabsTrigger>
                    </TabsList>
                    <TabsContent value="edit" className="mt-4">
                      <Textarea
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        placeholder="Enter your prompt here..."
                        className="min-h-[300px] glass-card border-white/20 text-white"
                      />
                    </TabsContent>
                    <TabsContent value="preview" className="mt-4">
                      <div className="min-h-[300px] glass-card border-white/20 p-4 rounded-md">
                        <pre className="text-white whitespace-pre-wrap font-sans">
                          {formData.content || 'Your prompt preview will appear here...'}
                        </pre>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Tags */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="ml-1 hover:text-red-400"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      placeholder="Add a tag"
                      className="glass-card border-white/20 text-white"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          addTag()
                        }
                      }}
                    />
                    <Button
                      type="button"
                      onClick={addTag}
                      variant="outline"
                      className="border-white/20"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="public" className="text-white">Public Visibility</Label>
                    <Switch
                      id="public"
                      checked={formData.public}
                      onCheckedChange={(checked) => setFormData({ ...formData, public: checked })}
                    />
                  </div>
                  <p className="text-sm text-gray-400">
                    {formData.public ? 'This prompt is visible to all users' : 'This prompt is private'}
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Prompt Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Views:</span>
                    <span className="text-white">{prompt?.views || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Rating:</span>
                    <span className="text-white">{(prompt?.rating || 0).toFixed(1)}/5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Created:</span>
                    <span className="text-white">{prompt?.createdAt ? new Date(prompt.createdAt).toLocaleDateString() : 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Updated:</span>
                    <span className="text-white">{prompt?.updatedAt ? new Date(prompt.updatedAt).toLocaleDateString() : 'N/A'}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Author Info</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">
                        {prompt.user?.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <div>
                      <div className="text-white font-medium">{prompt.user?.name || 'Unknown User'}</div>
                      <div className="text-gray-400 text-sm">{prompt.user?.email || 'No email'}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
