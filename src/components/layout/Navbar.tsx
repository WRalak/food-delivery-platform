'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/Button'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { data: session } = useSession()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navLinks = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'Restaurants', href: '/restaurants', icon: '🍽️' },
    { name: 'About', href: '/about', icon: 'ℹ️' },
    { name: 'Contact', href: '/contact', icon: '📞' },
  ]

  const userLinks = session ? [
    { name: 'My Orders', href: '/orders', icon: '📦' },
    { name: 'Profile', href: '/profile', icon: '👤' },
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
  ] : []

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white shadow-md transition-all duration-300 ${
      isScrolled ? 'shadow-lg' : ''
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-orange-600">🍽️</div>
              <span className="text-xl font-bold text-gray-900">FoodDelivery</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center text-gray-700 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                <span className="mr-2 text-lg">{link.icon}</span>
                {link.name}
              </Link>
            ))}
          </div>

          {/* User Links */}
          <div className="hidden md:flex items-center space-x-4">
            {userLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center text-gray-700 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                <span className="mr-2 text-lg">{link.icon}</span>
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-orange-600 transition-colors duration-200"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {session ? (
              <Button
                onClick={() => window.location.href = '/dashboard'}
                className="text-sm bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800"
              >
                {session.user?.role === 'ADMIN' ? 'Admin' : session.user?.role === 'RESTAURANT' ? 'Restaurant' : session.user?.role === 'DRIVER' ? 'Driver' : 'User'} Dashboard
              </Button>
            ) : (
              <>
                <Link href="/login">
                  <Button className="text-sm">Sign In</Button>
                </Link>
                <Link href="/signup">
                  <Button className="text-sm ml-2" variant="outline">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-white shadow-2xl">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-md text-gray-700 hover:text-gray-900"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              <nav className="space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="flex items-center text-gray-700 hover:text-orange-600 px-3 py-3 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    <span className="mr-3 text-lg">{link.icon}</span>
                    {link.name}
                  </Link>
                ))}
              </nav>
              
              {userLinks.length > 0 && (
                <div className="border-t pt-4 mt-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Account</h3>
                  <nav className="space-y-2">
                    {userLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="flex items-center text-gray-700 hover:text-orange-600 px-3 py-3 rounded-md text-sm font-medium transition-colors duration-200"
                      >
                        <span className="mr-3 text-lg">{link.icon}</span>
                        {link.name}
                      </Link>
                    ))}
                  </nav>
                </div>
              )}
            </div>

            {/* Mobile Auth */}
            <div className="border-t p-4">
              {session ? (
                <Button
                  onClick={() => window.location.href = '/dashboard'}
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-700"
                >
                  Dashboard
                </Button>
              ) : (
                <div className="space-y-3">
                  <Link href="/login">
                    <Button className="w-full">Sign In</Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="w-full" variant="outline">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
