'use client'

import { useSession } from 'next-auth/react'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/Button'

interface DashboardLayoutProps {
  children: React.ReactNode
  session: any
}

export function DashboardLayout({ children, session }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const { data: currentSession } = useSession()

  const userRole = currentSession?.user?.role || session?.user?.role

  const adminNavigation = [
    { name: 'Dashboard', href: '/dashboard/admin', icon: '📊' },
    { name: 'Restaurants', href: '/dashboard/admin/restaurants', icon: '🍽️' },
    { name: 'Users', href: '/dashboard/admin/users', icon: '👥' },
    { name: 'Orders', href: '/dashboard/admin/orders', icon: '📦' },
    { name: 'Payments', href: '/dashboard/admin/payments', icon: '💳' },
    { name: 'Settings', href: '/dashboard/admin/settings', icon: '⚙️' },
  ]

  const restaurantNavigation = [
    { name: 'Dashboard', href: '/dashboard/restaurant', icon: '📊' },
    { name: 'Orders', href: '/dashboard/restaurant/orders', icon: '📦' },
    { name: 'Menu', href: '/dashboard/restaurant/menu', icon: '🍽️' },
    { name: 'Categories', href: '/dashboard/restaurant/menu/categories', icon: '🏷️' },
    { name: 'Earnings', href: '/dashboard/restaurant/earnings', icon: '💰' },
    { name: 'Profile', href: '/dashboard/restaurant/profile', icon: '👤' },
  ]

  const driverNavigation = [
    { name: 'Dashboard', href: '/dashboard/driver', icon: '📊' },
    { name: 'Active Deliveries', href: '/dashboard/driver/active', icon: '🚚' },
    { name: 'Earnings', href: '/dashboard/driver/earnings', icon: '💰' },
  ]

  const getNavigation = () => {
    switch (userRole) {
      case 'ADMIN':
        return adminNavigation
      case 'RESTAURANT':
        return restaurantNavigation
      case 'DRIVER':
        return driverNavigation
      default:
        return []
    }
  }

  const navigation = getNavigation()

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex flex-col w-64 bg-white">
          <div className="flex items-center justify-between h-16 px-4 bg-orange-600">
            <span className="text-white font-bold">Dashboard</span>
            <Button
              variant="ghost"
              onClick={() => setSidebarOpen(false)}
              className="text-white hover:bg-orange-700"
            >
              ✕
            </Button>
          </div>
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                  pathname === item.href
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200 pt-5 pb-4 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-4">
            <img
              className="h-8 w-auto"
              src="/images/logo.svg"
              alt="Food Delivery"
            />
            <span className="ml-2 text-xl font-bold text-gray-900">Dashboard</span>
          </div>
          <nav className="mt-8 flex-1 px-2 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                  pathname === item.href
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white border-b border-gray-200 lg:hidden">
          <Button
            variant="ghost"
            onClick={() => setSidebarOpen(true)}
            className="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-500 lg:hidden"
          >
            ☰
          </Button>
          <div className="flex-1 flex justify-between px-4">
            <div className="flex-1 flex">
              <h1 className="text-lg font-semibold text-gray-900 self-center">
                Dashboard
              </h1>
            </div>
          </div>
        </div>

        <main className="flex-1">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
