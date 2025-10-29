import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    console.log('Search API called with:', { search, category, page, limit })

    const skip = (page - 1) * limit

    // Build where clause
    const where: any = {}
    
    if (search && search.trim()) {
      const searchTerm = search.trim()
      where.OR = [
        { title: { contains: searchTerm } },
        { description: { contains: searchTerm } },
        { content: { contains: searchTerm } },
        { tags: { contains: searchTerm } },
        { 
          user: { 
            name: { contains: searchTerm } 
          } 
        },
        {
          category: {
            name: { contains: searchTerm }
          }
        }
      ]
    }

    if (category) {
      where.categoryId = category
    }

    // Always show only public prompts for now
    where.public = true

    console.log('Search API called with:', { search, category, page, limit })
    console.log('Where clause:', JSON.stringify(where, null, 2))

    const [prompts, total] = await Promise.all([
      prisma.prompt.findMany({
        where,
        include: {
          user: {
            select: { id: true, name: true, image: true }
          },
          category: {
            select: { id: true, name: true, color: true, icon: true }
          },
          _count: {
            select: { favorites: true, ratings: true }
          }
        },
        orderBy: {
          [sortBy]: sortOrder as 'asc' | 'desc'
        },
        skip,
        take: limit
      }),
      prisma.prompt.count({ where })
    ])

    console.log(`Found ${prompts.length} prompts out of ${total} total`)
    console.log('Search results:', prompts.map(p => ({ id: p.id, title: p.title })))

    // Parse tags from JSON string
    const formattedPrompts = prompts.map((prompt: any) => ({
      ...prompt,
      tags: prompt.tags ? JSON.parse(prompt.tags) : [],
      favoriteCount: prompt._count.favorites,
      ratingCount: prompt._count.ratings
    }))

    return NextResponse.json({
      prompts: formattedPrompts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching prompts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch prompts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, content, categoryId, tags, public: isPublic = true } = body

    // For now, use the demo user - in production, get from session
    const demoUser = await prisma.user.findUnique({
      where: { email: 'demo@example.com' }
    })

    if (!demoUser) {
      return NextResponse.json(
        { error: 'Demo user not found' },
        { status: 500 }
      )
    }

    const prompt = await prisma.prompt.create({
      data: {
        title,
        description,
        content,
        categoryId,
        tags: JSON.stringify(tags || []),
        public: isPublic,
        userId: demoUser.id
      },
      include: {
        user: {
          select: { id: true, name: true, image: true }
        },
        category: {
          select: { id: true, name: true, color: true, icon: true }
        }
      }
    })

    return NextResponse.json({
      ...prompt,
      tags: prompt.tags ? JSON.parse(prompt.tags) : []
    })
  } catch (error) {
    console.error('Error creating prompt:', error)
    return NextResponse.json(
      { error: 'Failed to create prompt' },
      { status: 500 }
    )
  }
}
