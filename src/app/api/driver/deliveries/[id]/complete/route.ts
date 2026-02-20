import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/auth'
import { prisma } from '@/lib/db/prisma'
import { triggerOrderUpdate } from '@/lib/pusher'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DRIVER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get the order and verify it belongs to this driver
    const order = await prisma.order.findFirst({
      where: {
        id: params.id,
        driverId: session.user.id,
      },
      include: {
        user: true,
        restaurant: true,
      },
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    if (order.status !== 'OUT_FOR_DELIVERY') {
      return NextResponse.json({ error: 'Order not out for delivery' }, { status: 400 })
    }

    // Update order as delivered
    const updatedOrder = await prisma.order.update({
      where: { id: params.id },
      data: {
        status: 'DELIVERED',
        actualDeliveryTime: new Date(),
      },
      include: {
        user: true,
        restaurant: true,
        driver: true,
      },
    })

    // Send real-time updates
    await triggerOrderUpdate(params.id, 'DELIVERED', {
      actualDeliveryTime: new Date().toISOString(),
    })

    return NextResponse.json(updatedOrder)
  } catch (error) {
    console.error('Error completing delivery:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
