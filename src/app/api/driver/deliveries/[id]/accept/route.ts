import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/auth'
import { prisma } from '@/lib/db/prisma'
import { triggerOrderUpdate, triggerRestaurantUpdate } from '@/lib/pusher'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DRIVER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get the order and update it
    const order = await prisma.order.findUnique({
      where: { id: params.id },
      include: {
        user: true,
        restaurant: true,
      },
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    if (order.status !== 'READY_FOR_PICKUP') {
      return NextResponse.json({ error: 'Order not ready for pickup' }, { status: 400 })
    }

    // Update order with driver
    const updatedOrder = await prisma.order.update({
      where: { id: params.id },
      data: {
        driverId: session.user.id,
        status: 'ACCEPTED',
      },
      include: {
        user: true,
        restaurant: true,
        driver: true,
      },
    })

    // Send real-time updates
    await triggerOrderUpdate(params.id, 'ACCEPTED', {
      driver: {
        id: session.user.id,
        name: session.user.name,
      },
    })

    await triggerRestaurantUpdate(order.restaurantId, 'driver-assigned', {
      orderId: params.id,
      driver: {
        id: session.user.id,
        name: session.user.name,
      },
    })

    return NextResponse.json(updatedOrder)
  } catch (error) {
    console.error('Error accepting delivery:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
