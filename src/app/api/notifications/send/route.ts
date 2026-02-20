import { NextRequest, NextResponse } from 'next/server'
import { NotificationService } from '@/services/notificationService-simple'

export async function POST(request: NextRequest) {
  try {
    const { type, userId, orderId, restaurantId, driverId, message } = await request.json()

    const notificationService = new NotificationService()

    switch (type) {
      case 'order_update':
        await notificationService.sendOrderNotification(userId, orderId, message)
        break
      case 'restaurant_notification':
        await notificationService.sendRestaurantNotification(restaurantId, message)
        break
      case 'driver_notification':
        await notificationService.sendDriverNotification(driverId, orderId, message)
        break
      default:
        return NextResponse.json({ error: 'Invalid notification type' }, { status: 400 })
    }

    return NextResponse.json({ success: true, message: 'Notification sent successfully' })
  } catch (error) {
    console.error('Error sending notification:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
