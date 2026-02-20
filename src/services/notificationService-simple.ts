import { sendEmail, sendSMS } from '@/lib/email-simple'

export class NotificationService {
  async sendOrderNotification(userId: string, orderId: string, message: string) {
    try {
      // Send email notification
      await sendEmail({
        to: 'user@example.com', // In production, get user email from database
        subject: `Order Update - Order #${orderId}`,
        text: message,
      })

      // Send SMS notification (placeholder - in production, get user phone from database)
      await sendSMS({
        to: '+1234567890', // In production, get user phone from database
        message: `Order #${orderId}: ${message}`
      })
    } catch (error) {
      console.error('Error sending notification:', error)
    }
  }

  async sendRestaurantNotification(restaurantId: string, message: string) {
    try {
      // Send email notification to restaurant owner
      await sendEmail({
        to: 'restaurant@example.com', // In production, get restaurant owner email from database
        subject: 'New Order Received',
        text: `You have a new order. ${message}`,
      })
    } catch (error) {
      console.error('Error sending restaurant notification:', error)
    }
  }

  async sendDriverNotification(driverId: string, orderId: string, message: string) {
    try {
      // Send SMS notification to driver
      await sendSMS({
        to: '+1234567890', // In production, get driver phone from database
        message: `New delivery assigned: Order #${orderId}. ${message}`
      })
    } catch (error) {
      console.error('Error sending driver notification:', error)
    }
  }
}
