import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/components/providers'

export const metadata: Metadata = {
  title: 'Prompt Repository - AI Prompt Management Platform',
  description: 'Discover, create, and manage AI prompts for all your needs. Professional SaaS platform for prompt management.',
  keywords: ['AI prompts', 'prompt management', 'artificial intelligence', 'SaaS platform'],
  authors: [{ name: 'Prompt Repository Team' }],
  openGraph: {
    title: 'Prompt Repository - AI Prompt Management Platform',
    description: 'Discover, create, and manage AI prompts for all your needs.',
    type: 'website',
    url: 'https://prompt-repository.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans">
        <Providers>
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  )
}
