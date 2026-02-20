'use client'

import { useRealtimeOrder } from '@/hooks/useRealtimeOrder'
import { useEffect, useState } from 'react'

interface OrderTrackerProps {
  orderId: string
}

export function OrderTracker({ orderId }: OrderTrackerProps) {
  const { order, isConnected } = useRealtimeOrder(orderId)
  const [currentStatus, setCurrentStatus] = useState('')

  const orderSteps = [
    { key: 'PENDING', label: 'Order Placed', icon: '📝' },
    { key: 'CONFIRMED', label: 'Order Confirmed', icon: '✅' },
    { key: 'PREPARING', label: 'Preparing', icon: '👨‍🍳' },
    { key: 'READY_FOR_PICKUP', label: 'Ready for Pickup', icon: '🥡' },
    { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: '🚚' },
    { key: 'DELIVERED', label: 'Delivered', icon: '🎉' },
  ]

  const getCurrentStepIndex = (status: string) => {
    return orderSteps.findIndex(step => step.key === status)
  }

  useEffect(() => {
    if (order) {
      setCurrentStatus(order.status)
    }
  }, [order])

  if (!order) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-8 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const currentStepIndex = getCurrentStepIndex(currentStatus)

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-gray-900">Order Status</h3>
        <div className="flex items-center">
          <div className={`w-2 h-2 rounded-full mr-2 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-sm text-gray-500">
            {isConnected ? 'Live Tracking' : 'Offline'}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {orderSteps.map((step, index) => {
          const isActive = index <= currentStepIndex
          const isCurrent = index === currentStepIndex

          return (
            <div key={step.key} className="flex items-center">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                isActive ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                <span className="text-sm">{step.icon}</span>
              </div>
              <div className="ml-4 flex-1">
                <div className={`text-sm font-medium ${
                  isActive ? 'text-gray-900' : 'text-gray-400'
                }`}>
                  {step.label}
                </div>
                {isCurrent && (
                  <div className="text-xs text-orange-600 mt-1">In Progress</div>
                )}
                {isActive && !isCurrent && index < currentStepIndex && (
                  <div className="text-xs text-green-600 mt-1">Completed</div>
                )}
              </div>
              {isActive && (
                <div className="ml-4">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {order.estimatedDeliveryTime && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="text-sm text-gray-600">
            <span className="font-medium">Estimated Delivery:</span>{' '}
            {new Date(order.estimatedDeliveryTime).toLocaleTimeString()}
          </div>
        </div>
      )}
    </div>
  )
}
