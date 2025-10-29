'use client'

import { motion } from 'framer-motion'
import { 
  Search, 
  Bookmark, 
  Star, 
  Download, 
  Users, 
  Palette,
  Code,
  BarChart3 
} from 'lucide-react'

const features = [
  {
    icon: Search,
    title: 'Smart Search & Discovery',
    description: 'Find the perfect prompt with advanced search filters, tags, and AI-powered recommendations.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Bookmark,
    title: 'Organize & Save',
    description: 'Create collections, bookmark favorites, and organize prompts by projects and categories.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Star,
    title: 'Community Ratings',
    description: 'Rate and review prompts to help others discover the highest quality content.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Download,
    title: 'Export Anywhere',
    description: 'Export prompts to JSON, CSV, or Markdown format for use in any platform.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Users,
    title: 'Collaboration Tools',
    description: 'Share prompts with your team and collaborate on prompt libraries together.',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    icon: Code,
    title: 'Developer Friendly',
    description: 'Full REST API access for integrating prompts into your own applications.',
    color: 'from-red-500 to-pink-500'
  }
]

const categories = [
  { icon: Palette, name: 'Creative Writing', count: '2.5k+', color: 'text-pink-400' },
  { icon: BarChart3, name: 'Data Analysis', count: '1.8k+', color: 'text-blue-400' },
  { icon: Code, name: 'Programming', count: '3.2k+', color: 'text-green-400' },
]

export function Features() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Everything You Need
            </span>
            <br />
            <span className="text-white">For Prompt Management</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Built by developers, for developers. Our platform provides all the tools 
            you need to discover, create, and manage AI prompts at scale.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300 group"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} p-3 mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Popular Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-8">Popular Categories</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer group"
              >
                <category.icon className={`w-8 h-8 ${category.color} mx-auto mb-3 group-hover:scale-110 transition-transform`} />
                <h4 className="text-lg font-semibold text-white mb-1">{category.name}</h4>
                <p className="text-gray-400 text-sm">{category.count} prompts</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
