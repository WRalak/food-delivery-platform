import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/auth'
import { prisma } from '@/lib/db/prisma'
import { z } from 'zod'

const createOrderSchema = z.object({
  restaurantId: z.string(),
  items: z.array(z.object({
    menuItemId: z.string(),
    quantity: z.number().min(1),
  })),
  deliveryAddress: z.string(),
  specialInstructions: z.string().optional(),
})

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const restaurantId = searchParams.get('restaurantId')

    const where: any = {}
    
    if (session.user.role === 'USER') {
      where.userId = session.user.id
    } else if (session.user.role === 'RESTAURANT') {
      where.restaurantId = restaurantId
    } else if (session.user.role === 'DRIVER') {
      where.driverId = session.user.id
    }

    if (status) {
      where.status = status
    }

    const orders = await prisma.order.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
        restaurant: {
          select: {
            id: true,
            name: true,
            address: true,
            phone: true,
          },
        },
        driver: {
          select: {
            id: true,
            name: true,
            phone: true,
          },
        },
        orderItems: {
          include: {
            menuItem: true,
          },
        },
        payment: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'USER') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { restaurantId, items, deliveryAddress, specialInstructions } = createOrderSchema.parse(body)

    // Calculate total amount
    const menuItems = await prisma.menuItem.findMany({
      where: {
        id: { in: items.map(item => item.menuItemId) },
      },
    })

    let totalAmount = 0
    const orderItemsData = items.map(item => {
      const menuItem = menuItems.find((mi: any) => mi.id === item.menuItemId)
      const itemTotal = menuItem!.price * item.quantity
      totalAmount += itemTotal
      return {
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: menuItem!.price,
      }
    })

    const deliveryFee = 2.99
    totalAmount += deliveryFee

    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        restaurantId,
        totalAmount,
        deliveryFee,
        deliveryAddress,
        specialInstructions,
        status: 'PENDING',
        orderItems: {
          create: orderItemsData,
        },
      },
      include: {
        orderItems: {
          include: {
            menuItem: true,
          },
        },
        restaurant: true,
      },
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
