'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { 
  Heart, 
  Copy, 
  Share2, 
  Download, 
  Edit, 
  Star, 
  Calendar, 
  User,
  Eye,
  MessageSquare,
  ThumbsUp,
  Bookmark,
  ArrowLeft
} from 'lucide-react'
import { motion } from 'framer-motion'

interface Prompt {
  id: string
  title: string
  description: string
  content: string
  author: {
    id: string
    name: string
    email: string
    image?: string
  }
  category: {
    id: string
    name: string
    description: string
    color: string
    icon: string
  }
  tags: string[]
  public: boolean
  views: number
  rating: number
  totalRatings: number
  isFavorited: boolean
  createdAt: string
  updatedAt: string
}

export default function PromptDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [userRating, setUserRating] = useState(0)

  useEffect(() => {
    const fetchPrompt = async () => {
      try {
        const response = await fetch(`/api/prompts/${params.id}`)
        if (response.ok) {
          const data = await response.json()
          setPrompt(data)
        } else {
          setError('Prompt not found')
        }
      } catch (error) {
        setError('Failed to fetch prompt')
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchPrompt()
    }
  }, [params.id])

  const handleCopy = async () => {
    if (prompt) {
      await navigator.clipboard.writeText(prompt.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleFavorite = async () => {
    // TODO: Implement favorite functionality
    console.log('Toggle favorite')
  }

  const handleRate = async (rating: number) => {
    setUserRating(rating)
    // TODO: Implement rating functionality
    console.log('Rate prompt:', rating)
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: prompt?.title,
        text: prompt?.description,
        url: window.location.href,
      })
    } else {
      await navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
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

  if (error || !prompt) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Prompt Not Found</h1>
            <p className="text-gray-400 mb-6">{error}</p>
            <Button onClick={() => router.push('/prompts')} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Prompts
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
        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push('/prompts')}
                    className="text-gray-400 hover:text-white"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Badge 
                    className="px-3 py-1"
                    style={{ backgroundColor: prompt.category.color + '20', color: prompt.category.color }}
                  >
                    {prompt.category.name}
                  </Badge>
                </div>
                
                <h1 className="text-4xl font-bold text-white mb-4">
                  {prompt.title}
                </h1>
                
                <p className="text-gray-300 text-lg mb-6 max-w-3xl">
                  {prompt.description}
                </p>

                {/* Author & Meta Info */}
                <div className="flex items-center gap-6 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6">
                      <AvatarImage src={prompt.author.image} />
                      <AvatarFallback>{prompt.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{prompt.author.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(prompt.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{prompt.views} views</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{prompt.rating.toFixed(1)} ({prompt.totalRatings})</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleFavorite}
                  className="border-white/20"
                >
                  <Heart className={`w-4 h-4 mr-2 ${prompt.isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
                  {prompt.isFavorited ? 'Favorited' : 'Favorite'}
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShare}
                  className="border-white/20"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  className="border-white/20"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Prompt Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="formatted" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 glass-card">
                      <TabsTrigger value="formatted">Formatted</TabsTrigger>
                      <TabsTrigger value="raw">Raw Text</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="formatted" className="mt-4">
                      <div className="glass-card border-white/20 p-6 rounded-lg">
                        <pre className="text-white whitespace-pre-wrap font-sans leading-relaxed">
                          {prompt.content}
                        </pre>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="raw" className="mt-4">
                      <div className="glass-card border-white/20 p-6 rounded-lg">
                        <code className="text-green-400 whitespace-pre-wrap text-sm">
                          {prompt.content}
                        </code>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Tags */}
              {prompt.tags.length > 0 && (
                <Card className="glass-card border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Tags</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {prompt.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="hover:bg-white/20 cursor-pointer">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Usage Instructions */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">How to Use</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-300">
                  <div>
                    <h4 className="font-semibold text-white mb-2">1. Copy the Prompt</h4>
                    <p>Click the &quot;Copy&quot; button above to copy the prompt to your clipboard.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">2. Customize Variables</h4>
                    <p>Replace any placeholders in [BRACKETS] with your specific information.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">3. Use with AI</h4>
                    <p>Paste the customized prompt into your preferred AI tool (ChatGPT, Claude, etc.).</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Rating */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Rate this Prompt</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRate(star)}
                        className="transition-colors"
                      >
                        <Star 
                          className={`w-6 h-6 ${
                            star <= userRating 
                              ? 'fill-yellow-400 text-yellow-400' 
                              : 'text-gray-400 hover:text-yellow-400'
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                  <div className="text-sm text-gray-400">
                    Average: {prompt.rating.toFixed(1)}/5 ({prompt.totalRatings} ratings)
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-white/20"
                    onClick={handleCopy}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    {copied ? 'Copied!' : 'Copy Prompt'}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-white/20"
                    onClick={handleFavorite}
                  >
                    <Bookmark className="w-4 h-4 mr-2" />
                    Save to Favorites
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-white/20"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export as File
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-white/20"
                    onClick={() => router.push(`/create?duplicate=${prompt.id}`)}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Create Variant
                  </Button>
                </CardContent>
              </Card>

              {/* Category Info */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-3">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: prompt.category.color }}
                    />
                    <span className="text-white font-medium">{prompt.category.name}</span>
                  </div>
                  <p className="text-gray-400 text-sm">
                    {prompt.category.description}
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-blue-400 hover:text-blue-300"
                    onClick={() => router.push(`/prompts?category=${prompt.category.id}`)}
                  >
                    View more in {prompt.category.name}
                  </Button>
                </CardContent>
              </Card>

              {/* Author Info */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">About the Author</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar>
                      <AvatarImage src={prompt.author.image} />
                      <AvatarFallback>{prompt.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-white font-medium">{prompt.author.name}</div>
                      <div className="text-gray-400 text-sm">Prompt Creator</div>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="w-full border-white/20"
                    onClick={() => router.push(`/users/${prompt.author.id}`)}
                  >
                    <User className="w-4 h-4 mr-2" />
                    View Profile
                  </Button>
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
