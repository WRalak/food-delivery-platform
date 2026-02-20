'use client'

import { useState, useEffect } from 'react'

interface Notification {
  id: string
  type: 'email' | 'sms'
  category: 'order_update' | 'delivery_update' | 'promotional'
  message: string
  recipient: string
  status: 'sent' | 'failed' | 'pending'
  createdAt: string
}

export function NotificationHistory() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    try {
      // TODO: Fetch from API
      const mockNotifications: Notification[] = [
        {
          id: '1',
          type: 'email',
          category: 'order_update',
          message: 'Your order #12345 has been confirmed',
          recipient: 'user@example.com',
          status: 'sent',
          createdAt: '2024-01-15T10:30:00Z',
        },
        {
          id: '2',
          type: 'sms',
          category: 'delivery_update',
          message: 'Your order is out for delivery',
          recipient: '+1234567890',
          status: 'sent',
          createdAt: '2024-01-15T11:45:00Z',
        },
        {
          id: '3',
          type: 'email',
          category: 'promotional',
          message: 'Special offer: 20% off your next order!',
          recipient: 'user@example.com',
          status: 'sent',
          createdAt: '2024-01-14T09:00:00Z',
        },
      ]
      setNotifications(mockNotifications)
    } catch (error) {
      console.error('Error fetching notifications:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === filter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent':
        return 'bg-green-100 text-green-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    return type === 'email' ? '📧' : '📱'
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'order_update':
        return 'bg-blue-100 text-blue-800'
      case 'delivery_update':
        return 'bg-purple-100 text-purple-800'
      case 'promotional':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-gray-900">Notification History</h3>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
        >
          <option value="all">All Types</option>
          <option value="email">Email</option>
          <option value="sms">SMS</option>
        </select>
      </div>

      {filteredNotifications.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-400 text-4xl mb-2">📭</div>
          <p className="text-gray-500">No notifications found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotifications.map((notification) => (
            <div key={notification.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getTypeIcon(notification.type)}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500">
                      To: {notification.recipient}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(notification.category)}`}>
                    {notification.category.replace('_', ' ')}
                  </span>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(notification.status)}`}>
                    {notification.status}
                  </span>
                </div>
              </div>
              <div className="text-xs text-gray-500">
                {new Date(notification.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
