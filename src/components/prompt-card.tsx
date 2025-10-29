'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Heart, 
  Star, 
  Eye, 
  Copy, 
  Share, 
  MoreHorizontal,
  Calendar,
  User
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Prompt {
  id: string
  title: string
  description: string
  content: string
  tags: string[]
  rating: number
  views: number
  createdAt: string
  user: {
    id: string
    name: string
    image: string
  }
  category: {
    id: string
    name: string
    color: string
    icon: string
  }
  favoriteCount: number
  ratingCount: number
}

interface PromptCardProps {
  prompt: Prompt
  viewMode?: 'grid' | 'list'
}

export function PromptCard({ prompt, viewMode = 'grid' }: PromptCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleFavorite = () => {
    setIsFavorited(!isFavorited)
    // TODO: Implement API call to toggle favorite
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 rounded-xl hover:scale-[1.02] transition-all duration-300 group"
      >
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div>
                <Link href={`/prompts/${prompt.id}`}>
                  <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                    {prompt.title}
                  </h3>
                </Link>
                <p className="text-gray-300 mt-1 line-clamp-2">{prompt.description}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleFavorite}
                className={cn(
                  "shrink-0 ml-4",
                  isFavorited ? "text-red-400 hover:text-red-300" : "text-gray-400 hover:text-red-400"
                )}
              >
                <Heart className={cn("w-5 h-5", isFavorited && "fill-current")} />
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <Badge
                variant="outline"
                className="border-opacity-50"
                style={{ borderColor: prompt.category.color, color: prompt.category.color }}
              >
                {prompt.category.name}
              </Badge>
              {prompt.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span>{prompt.rating.toFixed(1)}</span>
                  <span>({prompt.ratingCount})</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{prompt.views}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{prompt.favoriteCount}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  className="border-white/20"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
                <Button variant="ghost" size="icon">
                  <Share className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex md:flex-col items-center md:items-end gap-4 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-6">
            <div className="flex items-center gap-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={prompt.user.image} alt={prompt.user.name} />
                <AvatarFallback>{prompt.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <div className="text-white font-medium">{prompt.user.name}</div>
                <div className="text-gray-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formatDate(prompt.createdAt)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 rounded-xl hover:scale-105 transition-all duration-300 group h-full flex flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <Link href={`/prompts/${prompt.id}`}>
            <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
              {prompt.title}
            </h3>
          </Link>
          <p className="text-gray-300 text-sm mt-1 line-clamp-2">{prompt.description}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleFavorite}
          className={cn(
            "shrink-0 ml-2",
            isFavorited ? "text-red-400 hover:text-red-300" : "text-gray-400 hover:text-red-400"
          )}
        >
          <Heart className={cn("w-4 h-4", isFavorited && "fill-current")} />
        </Button>
      </div>

      {/* Category and Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Badge
          variant="outline"
          className="border-opacity-50 text-xs"
          style={{ borderColor: prompt.category.color, color: prompt.category.color }}
        >
          {prompt.category.name}
        </Badge>
        {prompt.tags.slice(0, 2).map((tag) => (
          <Badge key={tag} variant="secondary" className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Content Preview */}
      <div className="flex-1 mb-4">
        <p className="text-gray-400 text-sm line-clamp-3">{prompt.content}</p>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
        <div className="flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-400" />
          <span>{prompt.rating.toFixed(1)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Eye className="w-3 h-3" />
          <span>{prompt.views}</span>
        </div>
        <div className="flex items-center gap-1">
          <Heart className="w-3 h-3" />
          <span>{prompt.favoriteCount}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div className="flex items-center gap-2">
          <Avatar className="w-6 h-6">
            <AvatarImage src={prompt.user.image} alt={prompt.user.name} />
            <AvatarFallback className="text-xs">{prompt.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-gray-400">{prompt.user.name}</span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="text-xs px-2 py-1 h-auto"
          >
            <Copy className="w-3 h-3 mr-1" />
            {copied ? 'Copied!' : 'Copy'}
          </Button>
          <Button variant="ghost" size="icon" className="w-6 h-6">
            <Share className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
