'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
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
import { Eye, Save, X, Plus } from 'lucide-react'

interface Category {
  id: string
  name: string
  description: string
  color: string
  icon: string
}

export default function CreatePromptPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState<Category[]>([])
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

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories')
        const data = await response.json()
        setCategories(data.categories || [])
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    }
    fetchCategories()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.description || !formData.content || !formData.categoryId) {
      alert('Please fill in all required fields')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/prompts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const prompt = await response.json()
        router.push(`/prompts/${prompt.id}`)
      } else {
        alert('Failed to create prompt')
      }
    } catch (error) {
      console.error('Error creating prompt:', error)
      alert('Error creating prompt')
    } finally {
      setLoading(false)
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

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-white mb-4">
              Create New Prompt
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl">
              Share your AI prompt with the community. Create detailed prompts 
              that help others achieve their goals.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <form onSubmit={handleSubmit} className="space-y-8">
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
                        placeholder="Enter a descriptive title for your prompt"
                        className="mt-1 glass-card border-white/20 text-white"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="description" className="text-white">Description *</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Briefly describe what this prompt does and when to use it"
                        className="mt-1 glass-card border-white/20 text-white"
                        rows={3}
                        required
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
                          placeholder="Enter your prompt here... Use [PLACEHOLDER] for variables that users should replace."
                          className="min-h-[300px] glass-card border-white/20 text-white"
                          required
                        />
                        <p className="text-sm text-gray-400 mt-2">
                          Tip: Use square brackets like [TOPIC] or [AUDIENCE] for placeholders
                        </p>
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
                    <CardTitle className="text-white">Publish Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="public" className="text-white">Make Public</Label>
                      <Switch
                        id="public"
                        checked={formData.public}
                        onCheckedChange={(checked) => setFormData({ ...formData, public: checked })}
                      />
                    </div>
                    <p className="text-sm text-gray-400">
                      Public prompts can be discovered and used by the community
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Tips</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-gray-300">
                    <div>
                      <h4 className="font-medium text-white">Good Titles</h4>
                      <p>Be specific and descriptive about what the prompt does</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Clear Instructions</h4>
                      <p>Include context and expected output format</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Use Placeholders</h4>
                      <p>Mark variables with [BRACKETS] for easy customization</p>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-3">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {loading ? 'Creating...' : 'Create Prompt'}
                  </Button>
                  
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-white/20"
                    onClick={() => router.push('/prompts')}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  )
}
