import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/auth'
import { prisma } from '@/lib/db/prisma'
import { z } from 'zod'

const updateMenuItemSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  price: z.number().min(0).optional(),
  category: z.string().min(1).optional(),
  isAvailable: z.boolean().optional(),
  image: z.string().url().optional(),
})

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'RESTAURANT') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const updateData = updateMenuItemSchema.parse(body)

    // Verify the menu item belongs to the user's restaurant
    const menuItem = await prisma.menuItem.findFirst({
      where: {
        id: params.id,
        restaurant: {
          ownerId: session.user.id,
        },
      },
    })

    if (!menuItem) {
      return NextResponse.json({ error: 'Menu item not found' }, { status: 404 })
    }

    const updatedMenuItem = await prisma.menuItem.update({
      where: { id: params.id },
      data: updateData,
    })

    return NextResponse.json(updatedMenuItem)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error updating menu item:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'RESTAURANT') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify the menu item belongs to the user's restaurant
    const menuItem = await prisma.menuItem.findFirst({
      where: {
        id: params.id,
        restaurant: {
          ownerId: session.user.id,
        },
      },
    })

    if (!menuItem) {
      return NextResponse.json({ error: 'Menu item not found' }, { status: 404 })
    }

    await prisma.menuItem.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Menu item deleted successfully' })
  } catch (error) {
    console.error('Error deleting menu item:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
