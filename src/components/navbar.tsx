'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { Menu, X, Zap, User, LogOut } from 'lucide-react'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // Mock session for demo purposes
  const session = null
  const status = 'loaded'

  const signIn = () => {
    console.log('Sign in clicked')
  }

  const signOut = () => {
    console.log('Sign out clicked')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative">
              <Zap className="h-8 w-8 text-blue-400" />
              <div className="absolute inset-0 h-8 w-8 bg-blue-400 rounded-full blur-md opacity-30"></div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              PromptRepo
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/prompts" className="text-gray-300 hover:text-white transition-colors">
              Browse Prompts
            </Link>
            <Link href="/categories" className="text-gray-300 hover:text-white transition-colors">
              Categories
            </Link>
            <Link href="/create" className="text-gray-300 hover:text-white transition-colors">
              Create
            </Link>
            <Link href="/admin" className="text-orange-300 hover:text-orange-200 transition-colors font-medium">
              Admin
            </Link>
          </div>

          {/* Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            <Button onClick={() => signIn()} className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
              Sign In
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col space-y-4">
              <Link href="/prompts" className="text-gray-300 hover:text-white transition-colors">
                Browse Prompts
              </Link>
              <Link href="/categories" className="text-gray-300 hover:text-white transition-colors">
                Categories
              </Link>
              <Link href="/create" className="text-gray-300 hover:text-white transition-colors">
                Create
              </Link>
              <Button onClick={() => signIn()} className="bg-gradient-to-r from-blue-500 to-purple-500">
                Sign In
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
