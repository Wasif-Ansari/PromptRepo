'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Badge } from '@/components/ui/badge'
import { PenTool, Briefcase, Code, BookOpen, BarChart3, Palette, ArrowRight } from 'lucide-react'

interface Category {
  id: string
  name: string
  description: string
  color: string
  icon: string
  promptCount: number
}

const iconMap: { [key: string]: any } = {
  PenTool,
  Briefcase, 
  Code,
  BookOpen,
  BarChart3,
  Palette
}

export default function CategoriesPage() {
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

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Browse Categories
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Discover prompts organized by use case and industry. From creative writing 
                to technical documentation, find exactly what you need.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass-card p-8 rounded-xl animate-pulse">
                  <div className="w-12 h-12 bg-gray-600 rounded-lg mb-4"></div>
                  <div className="h-6 bg-gray-600 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-gray-600 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-600 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map((category, index) => {
                const IconComponent = iconMap[category.icon] || PenTool
                
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Link href={`/prompts?category=${category.id}`}>
                      <div className="glass-card p-8 rounded-xl hover:scale-105 transition-all duration-300 group cursor-pointer h-full">
                        <div className="flex items-center mb-6">
                          <div 
                            className="w-16 h-16 rounded-xl p-4 mr-4 group-hover:scale-110 transition-transform"
                            style={{ backgroundColor: `${category.color}20`, border: `1px solid ${category.color}40` }}
                          >
                            <IconComponent 
                              className="w-8 h-8" 
                              style={{ color: category.color }}
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all">
                              {category.name}
                            </h3>
                            <Badge variant="secondary" className="mt-1">
                              {category.promptCount} prompts
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-gray-300 mb-6 leading-relaxed">
                          {category.description}
                        </p>
                        
                        <div className="flex items-center text-blue-400 group-hover:text-blue-300 transition-colors">
                          <span className="font-medium">Explore prompts</span>
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
