'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { SearchBar } from '@/components/search-bar'
import { CategoryFilter } from '@/components/category-filter'
import { PromptCard } from '@/components/prompt-card'
import { Pagination } from '@/components/pagination'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Grid, List, SlidersHorizontal } from 'lucide-react'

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

function PromptsContent() {
  const searchParams = useSearchParams()
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('desc')

  useEffect(() => {
    const fetchPromptsData = async () => {
      setLoading(true)
      try {
        const params = new URLSearchParams({
          page: currentPage.toString(),
          limit: '12',
          search: searchTerm,
          category: selectedCategory,
          sortBy,
          sortOrder
        })

        const response = await fetch(`/api/prompts?${params}`)
        const data = await response.json()
        
        console.log('Prompts page received data:', { 
          searchTerm, 
          promptsCount: data.prompts?.length || 0, 
          totalPages: data.pagination?.totalPages || 1 
        })
        
        setPrompts(data.prompts || [])
        setTotalPages(data.pagination?.totalPages || 1)
      } catch (error) {
        console.error('Error fetching prompts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPromptsData()
  }, [currentPage, searchTerm, selectedCategory, sortBy, sortOrder])

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    setCurrentPage(1)
  }

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId)
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-4">
                  Discover AI Prompts
                </h1>
                <p className="text-gray-300 text-lg max-w-2xl">
                  Browse thousands of high-quality prompts across all categories. 
                  Find the perfect prompt for your next project.
                </p>
              </div>
              <div className="hidden lg:block">
                <Button 
                  className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                  onClick={() => window.location.href = '/create'}
                >
                  Create New Prompt
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search and Filters */}
          <div className="mb-8 space-y-4">
            <SearchBar onSearch={handleSearch} placeholder="Search prompts..." />
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <CategoryFilter 
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
              />
              
              <div className="flex items-center gap-4">
                {/* Sort Options */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-white/20 text-white"
                  >
                    <SlidersHorizontal className="w-4 h-4 mr-2" />
                    Sort: {sortBy === 'createdAt' ? 'Latest' : sortBy === 'rating' ? 'Top Rated' : 'Most Viewed'}
                  </Button>
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center border border-white/20 rounded-lg p-1">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="px-3"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="px-3"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass-card p-6 rounded-xl animate-pulse">
                  <div className="h-4 bg-gray-600 rounded w-3/4 mb-4"></div>
                  <div className="h-3 bg-gray-600 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-600 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          )}

          {/* Prompts Grid/List */}
          {!loading && (
            <>
              {prompts.length > 0 ? (
                <div className={viewMode === 'grid' 
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                  : "space-y-4"
                }>
                  {prompts.map((prompt) => (
                    <PromptCard 
                      key={prompt.id} 
                      prompt={prompt} 
                      viewMode={viewMode}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-400 text-lg">No prompts found matching your criteria.</p>
                  <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function PromptsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PromptsContent />
    </Suspense>
  )
}
