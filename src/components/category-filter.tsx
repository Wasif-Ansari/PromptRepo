'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PenTool, Briefcase, Code, BookOpen, BarChart3, Palette } from 'lucide-react'

interface Category {
  id: string
  name: string
  description: string
  color: string
  icon: string
  promptCount: number
}

interface CategoryFilterProps {
  selectedCategory: string
  onCategoryChange: (categoryId: string) => void
}

const iconMap: { [key: string]: any } = {
  PenTool,
  Briefcase,
  Code,
  BookOpen,
  BarChart3,
  Palette
}

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories')
        const data = await response.json()
        setCategories(data.categories || [])
      } catch (error) {
        console.error('Error fetching categories:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (loading) {
    return (
      <div className="flex flex-wrap gap-2">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-8 w-24 bg-gray-600 rounded-full animate-pulse"></div>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={selectedCategory === '' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onCategoryChange('')}
        className="border-white/20"
      >
        All Categories
      </Button>
      
      {categories.map((category) => {
        const IconComponent = iconMap[category.icon] || PenTool
        
        return (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => onCategoryChange(category.id)}
            className="border-white/20 flex items-center gap-2"
          >
            <IconComponent className="w-4 h-4" style={{ color: category.color }} />
            {category.name}
            <Badge variant="secondary" className="ml-1 text-xs">
              {category.promptCount}
            </Badge>
          </Button>
        )
      })}
    </div>
  )
}
