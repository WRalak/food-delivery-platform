import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/auth'
import { prisma } from '@/lib/db/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DRIVER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    const where: any = {
      driverId: session.user.id,
    }

    if (status === 'active') {
      where.status = {
        in: ['ACCEPTED', 'PICKED_UP', 'OUT_FOR_DELIVERY']
      }
    } else if (status === 'completed') {
      where.status = 'DELIVERED'
    }

    const deliveries = await prisma.order.findMany({
      where,
      include: {
        restaurant: {
          select: {
            id: true,
            name: true,
            address: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            address: true,
          },
        },
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Transform the data to match the frontend expectations
    const transformedDeliveries = deliveries.map((order: any) => ({
      id: order.id,
      order: order,
      restaurant: order.restaurant,
      customerAddress: order.deliveryAddress,
      distance: '2.5 km', // TODO: Calculate actual distance
      estimatedTime: '15 min', // TODO: Calculate actual time
      earnings: '$8.50', // TODO: Calculate actual earnings
      status: order.status,
    }))

    return NextResponse.json(transformedDeliveries)
  } catch (error) {
    console.error('Error fetching deliveries:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
