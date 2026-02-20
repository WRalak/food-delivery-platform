import Pusher from 'pusher'

export const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.PUSHER_CLUSTER!,
  useTLS: true,
})

export const triggerOrderUpdate = async (orderId: string, status: string, data?: any) => {
  await pusher.trigger(`order-${orderId}`, 'status-update', {
    status,
    timestamp: new Date().toISOString(),
    ...data,
  })
}

export const triggerRestaurantUpdate = async (restaurantId: string, event: string, data: any) => {
  await pusher.trigger(`restaurant-${restaurantId}`, event, {
    timestamp: new Date().toISOString(),
    ...data,
  })
}

export const triggerDriverUpdate = async (driverId: string, event: string, data: any) => {
  await pusher.trigger(`driver-${driverId}`, event, {
    timestamp: new Date().toISOString(),
    ...data,
  })
}
