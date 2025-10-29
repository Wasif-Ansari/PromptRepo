import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params
    const prompt = await prisma.prompt.findUnique({
      where: {
        id: params.id,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
        category: true,
        favorites: true,
        ratings: true,
      },
    })

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt not found' }, { status: 404 })
    }

    // Calculate average rating
    const averageRating = prompt.ratings.length > 0
      ? prompt.ratings.reduce((sum: number, rating: any) => sum + rating.score, 0) / prompt.ratings.length
      : 0

    // Parse tags from JSON
    let tags: string[] = []
    try {
      tags = typeof prompt.tags === 'string' ? JSON.parse(prompt.tags) : prompt.tags || []
    } catch {
      tags = []
    }

    // Increment view count
    await prisma.prompt.update({
      where: { id: params.id },
      data: { views: { increment: 1 } },
    })

    const response = {
      id: prompt.id,
      title: prompt.title,
      description: prompt.description,
      content: prompt.content,
      author: prompt.user,
      category: prompt.category,
      tags,
      public: prompt.public,
      views: prompt.views + 1,
      rating: averageRating,
      totalRatings: prompt.ratings.length,
      isFavorited: false, // TODO: Check if current user has favorited
      createdAt: prompt.createdAt.toISOString(),
      updatedAt: prompt.updatedAt.toISOString(),
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch prompt' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params
    const body = await request.json()
    const { title, description, content, categoryId, tags, public: isPublic } = body

    const prompt = await prisma.prompt.update({
      where: { id: params.id },
      data: {
        title,
        description,
        content,
        categoryId,
        tags: JSON.stringify(tags),
        public: isPublic,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
        category: true,
      },
    })

    // Parse tags back for response
    let parsedTags: string[] = []
    try {
      parsedTags = typeof prompt.tags === 'string' ? JSON.parse(prompt.tags) : prompt.tags || []
    } catch {
      parsedTags = []
    }

    const response = {
      ...prompt,
      tags: parsedTags,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json(
      { error: 'Failed to update prompt' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params
    await prisma.prompt.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Prompt deleted successfully' })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json(
      { error: 'Failed to delete prompt' },
      { status: 500 }
    )
  }
}
