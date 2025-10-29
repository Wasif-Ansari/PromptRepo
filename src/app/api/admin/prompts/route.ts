import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const prompts = await prisma.prompt.findMany({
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
        _count: {
          select: {
            favorites: true,
            ratings: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Format prompts with parsed tags
    const formattedPrompts = prompts.map((prompt: any) => {
      let tags: string[] = []
      try {
        tags = typeof prompt.tags === 'string' ? JSON.parse(prompt.tags) : prompt.tags || []
      } catch {
        tags = []
      }

      return {
        ...prompt,
        tags,
      }
    })

    return NextResponse.json({ prompts: formattedPrompts })
  } catch (error) {
    console.error('Error fetching admin prompts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch prompts' },
      { status: 500 }
    )
  }
}
