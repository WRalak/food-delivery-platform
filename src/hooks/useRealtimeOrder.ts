'use client'

import { useEffect, useState } from 'react'
import Pusher from 'pusher-js'
import { Order } from '@/types'

export const useRealtimeOrder = (orderId: string) => {
  const [order, setOrder] = useState<Order | null>(null)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    if (!orderId) return

    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    })

    const channel = pusher.subscribe(`order-${orderId}`)

    channel.bind('status-update', (data: any) => {
      setOrder(prev => prev ? { ...prev, ...data } : null)
    })

    channel.bind('pusher:subscription_succeeded', () => {
      setIsConnected(true)
    })

    channel.bind('pusher:subscription_error', (err: any) => {
      console.error('Pusher subscription error:', err)
      setIsConnected(false)
    })

    return () => {
      channel.unbind_all()
      channel.unsubscribe()
      pusher.disconnect()
    }
  }, [orderId])

  return { order, isConnected }
}
