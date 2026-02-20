'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Order {
  id: string
  user: { name: string; email: string }
  restaurant: { name: string }
  totalAmount: number
  status: string
  createdAt: string
}

export function RecentOrders() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    // Mock data for now
    setOrders([
      {
        id: '1',
        user: { name: 'John Doe', email: 'john@example.com' },
        restaurant: { name: 'Pizza Palace' },
        totalAmount: 25.99,
        status: 'DELIVERED',
        createdAt: '2024-01-15T10:30:00Z',
      },
      {
        id: '2',
        user: { name: 'Jane Smith', email: 'jane@example.com' },
        restaurant: { name: 'Burger Barn' },
        totalAmount: 18.50,
        status: 'OUT_FOR_DELIVERY',
        createdAt: '2024-01-15T11:45:00Z',
      },
      {
        id: '3',
        user: { name: 'Bob Johnson', email: 'bob@example.com' },
        restaurant: { name: 'Sushi Station' },
        totalAmount: 42.75,
        status: 'PREPARING',
        createdAt: '2024-01-15T12:15:00Z',
      },
    ])
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DELIVERED':
        return 'bg-green-100 text-green-800'
      case 'OUT_FOR_DELIVERY':
        return 'bg-blue-100 text-blue-800'
      case 'PREPARING':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Recent Orders</h3>
        <Link
          href="/dashboard/admin/orders"
          className="text-sm text-orange-600 hover:text-orange-500"
        >
          View all
        </Link>
      </div>
      
      <div className="overflow-hidden">
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{order.user.name}</p>
                    <p className="text-sm text-gray-500">{order.restaurant.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">${order.totalAmount}</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
