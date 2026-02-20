'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'

interface NotificationPreferences {
  emailNotifications: boolean
  smsNotifications: boolean
  orderUpdates: boolean
  deliveryUpdates: boolean
  promotionalEmails: boolean
}

export function NotificationPreferences() {
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    emailNotifications: true,
    smsNotifications: true,
    orderUpdates: true,
    deliveryUpdates: true,
    promotionalEmails: false,
  })
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleToggle = (key: keyof NotificationPreferences) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      // TODO: Save preferences to database
      console.log('Saving preferences:', preferences)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error('Error saving preferences:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-6">Notification Preferences</h3>
      
      <div className="space-y-6">
        {/* Notification Channels */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Notification Channels</h4>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Email Notifications</span>
              <input
                type="checkbox"
                checked={preferences.emailNotifications}
                onChange={() => handleToggle('emailNotifications')}
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">SMS Notifications</span>
              <input
                type="checkbox"
                checked={preferences.smsNotifications}
                onChange={() => handleToggle('smsNotifications')}
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
            </label>
          </div>
        </div>

        {/* Notification Types */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Notification Types</h4>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Order Updates</span>
              <input
                type="checkbox"
                checked={preferences.orderUpdates}
                onChange={() => handleToggle('orderUpdates')}
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Delivery Updates</span>
              <input
                type="checkbox"
                checked={preferences.deliveryUpdates}
                onChange={() => handleToggle('deliveryUpdates')}
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Promotional Emails</span>
              <input
                type="checkbox"
                checked={preferences.promotionalEmails}
                onChange={() => handleToggle('promotionalEmails')}
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
            </label>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Contact Information</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                defaultValue="user@example.com"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Enter your email address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                defaultValue="+1234567890"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Enter your phone number"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            disabled={loading}
            className={saved ? 'bg-green-600 hover:bg-green-700' : ''}
          >
            {loading ? 'Saving...' : saved ? 'Saved!' : 'Save Preferences'}
          </Button>
        </div>
      </div>
    </div>
  )
}
