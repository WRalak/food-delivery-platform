'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { useRealtimeOrder } from '@/hooks/useRealtimeOrder'

interface Delivery {
  id: string
  order: any
  restaurant: any
  customerAddress: string
  distance: string
  estimatedTime: string
  earnings: string
  status: string
}

export default function ActiveDeliveries() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchActiveDeliveries()
  }, [])

  const fetchActiveDeliveries = async () => {
    try {
      const response = await fetch('/api/driver/deliveries?status=active')
      if (response.ok) {
        const data = await response.json()
        setDeliveries(data)
      }
    } catch (error) {
      console.error('Error fetching active deliveries:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAcceptDelivery = async (deliveryId: string) => {
    try {
      const response = await fetch(`/api/driver/deliveries/${deliveryId}/accept`, {
        method: 'POST',
      })
      if (response.ok) {
        setDeliveries(deliveries.filter(d => d.id !== deliveryId))
      }
    } catch (error) {
      console.error('Error accepting delivery:', error)
    }
  }

  const handleCompleteDelivery = async (deliveryId: string) => {
    try {
      const response = await fetch(`/api/driver/deliveries/${deliveryId}/complete`, {
        method: 'POST',
      })
      if (response.ok) {
        setDeliveries(deliveries.filter(d => d.id !== deliveryId))
      }
    } catch (error) {
      console.error('Error completing delivery:', error)
    }
  }

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                <div className="h-3 bg-gray-200 rounded w-4/6"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Active Deliveries</h1>
        <p className="mt-2 text-gray-600">Manage your current deliveries</p>
      </div>

      {deliveries.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📦</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No active deliveries
          </h3>
          <p className="text-gray-500">
            You don't have any active deliveries at the moment.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {deliveries.map((delivery) => (
            <DeliveryCard
              key={delivery.id}
              delivery={delivery}
              onAccept={() => handleAcceptDelivery(delivery.id)}
              onComplete={() => handleCompleteDelivery(delivery.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface DeliveryCardProps {
  delivery: Delivery
  onAccept: () => void
  onComplete: () => void
}

function DeliveryCard({ delivery, onAccept, onComplete }: DeliveryCardProps) {
  const { order } = useRealtimeOrder(delivery.order.id)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACCEPTED':
        return 'bg-blue-100 text-blue-800'
      case 'PICKED_UP':
        return 'bg-purple-100 text-purple-800'
      case 'OUT_FOR_DELIVERY':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-medium text-gray-900">
            Order #{delivery.order.id}
          </h3>
          <p className="text-sm text-gray-600">{delivery.restaurant.name}</p>
        </div>
        <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(delivery.status)}`}>
          {delivery.status.replace('_', ' ')}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Customer Address</p>
          <p className="text-sm font-medium text-gray-900">
            {delivery.customerAddress}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Distance</p>
          <p className="text-sm font-medium text-gray-900">{delivery.distance}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Est. Time</p>
          <p className="text-sm font-medium text-gray-900">
            {delivery.estimatedTime}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Earnings</p>
          <p className="text-sm font-medium text-green-600">
            {delivery.earnings}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Order Total</p>
          <p className="text-sm font-medium text-gray-900">
            ${delivery.order.totalAmount}
          </p>
        </div>
      </div>

      {order && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">
            Order Items:
          </p>
          <div className="space-y-1">
            {order.orderItems?.map((item: any, index: number) => (
              <div key={index} className="text-sm text-gray-600">
                {item.quantity}x {item.menuItem.name}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex space-x-3">
        {delivery.status === 'PENDING' && (
          <Button onClick={onAccept} className="flex-1">
            Accept Delivery
          </Button>
        )}
        {delivery.status === 'PICKED_UP' && (
          <Button onClick={onComplete} className="flex-1">
            Mark as Delivered
          </Button>
        )}
        <Button variant="outline">
          View Details
        </Button>
      </div>
    </div>
  )
}
