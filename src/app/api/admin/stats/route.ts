import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get basic stats
    const [totalPrompts, totalUsers, totalCategories] = await Promise.all([
      prisma.prompt.count(),
      prisma.user.count(),
      prisma.category.count(),
    ])

    // Get total views
    const viewsResult = await prisma.prompt.aggregate({
      _sum: {
        views: true,
      },
    })

    // Get average rating
    const ratingsResult = await prisma.rating.aggregate({
      _avg: {
        score: true,
      },
    })

    // Get today's prompts
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayPrompts = await prisma.prompt.count({
      where: {
        createdAt: {
          gte: today,
        },
      },
    })

    const stats = {
      totalPrompts,
      totalUsers,
      totalCategories,
      totalViews: viewsResult._sum.views || 0,
      avgRating: ratingsResult._avg.score || 0,
      todayPrompts,
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
