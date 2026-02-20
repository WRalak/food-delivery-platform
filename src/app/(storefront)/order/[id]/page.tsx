'use client'

import { useEffect, useState } from 'react'
import { OrderTracker } from '@/components/storefront/OrderTracker'
import { useRealtimeOrder } from '@/hooks/useRealtimeOrder'

export default function OrderPage({ params }: { params: { id: string } }) {
  const { order } = useRealtimeOrder(params.id)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (order) {
      setLoading(false)
    }
  }, [order])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h1>
          <p className="text-gray-600">The order you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">
              Order #{order.id}
            </h1>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <OrderTracker orderId={params.id} />
                
                <div className="mt-8 bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Order Details</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-500">Restaurant:</span>
                      <span className="ml-2 text-sm font-medium text-gray-900">
                        {order.restaurant?.name}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Delivery Address:</span>
                      <span className="ml-2 text-sm font-medium text-gray-900">
                        {order.deliveryAddress}
                      </span>
                    </div>
                    {order.specialInstructions && (
                      <div>
                        <span className="text-sm text-gray-500">Special Instructions:</span>
                        <span className="ml-2 text-sm font-medium text-gray-900">
                          {order.specialInstructions}
                        </span>
                      </div>
                    )}
                    <div>
                      <span className="text-sm text-gray-500">Total Amount:</span>
                      <span className="ml-2 text-lg font-bold text-orange-600">
                        ${order.totalAmount?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Order Items</h3>
                  <div className="space-y-4">
                    {order.orderItems?.map((item: any, index: number) => (
                      <div key={index} className="flex items-center justify-between bg-white p-4 rounded-lg">
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-900">
                            {item.quantity}x {item.menuItem.name}
                          </h4>
                          {item.menuItem.description && (
                            <p className="text-sm text-gray-600 mt-1">
                              {item.menuItem.description}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-medium text-gray-900">Subtotal</span>
                      <span className="text-lg font-medium text-gray-900">
                        ${(order.totalAmount - order.deliveryFee)?.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-lg font-medium text-gray-900">Delivery Fee</span>
                      <span className="text-lg font-medium text-gray-900">
                        ${order.deliveryFee?.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
                      <span className="text-xl font-bold text-gray-900">Total</span>
                      <span className="text-xl font-bold text-orange-600">
                        ${order.totalAmount?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
