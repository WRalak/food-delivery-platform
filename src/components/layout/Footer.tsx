import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">FoodDelivery</h3>
            <p className="text-gray-300 mb-4">
              Your trusted partner for delicious food delivery from local restaurants.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s5.373-12 12-12 5.373 12 12 12zm0 1.41l-4.29 4.29c-.39.39-1.02.39-1.41 0l4.29-4.29c.39-.39.39-1.02 0-1.41l-4.3-4.29c-.38-.39-1.02-.39-1.41 0z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a1 1 0 00-1.003-1.003l-2.96-2.953a1 1 0 00-1.003-1.003l-2.96 2.954a1 1 0 001.003 1.003l2.96 2.953c.537.001 1.003.003z"/>
                  <path d="M16.804 10.5c-.823 0-1.5-.677-1.5-1.5s-.677-1.5-1.5-1.5.5.823 1.5 1.5 1.5zm-15.604-3.5c-.823 0-1.5-.677-1.5-1.5s-.677-1.5-1.5-1.5.5.823 1.5 1.5 1.5zm15.604 3.5c-.823 0-1.5-.677-1.5-1.5s-.677-1.5-1.5-1.5.5.823 1.5 1.5 1.5z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/restaurants" className="text-gray-300 hover:text-white transition-colors">
                  Browse Restaurants
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-300 hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/restaurants?category=pizza" className="text-gray-300 hover:text-white transition-colors">
                  Pizza Delivery
                </Link>
              </li>
              <li>
                <Link href="/restaurants?category=burgers" className="text-gray-300 hover:text-white transition-colors">
                  Burger Delivery
                </Link>
              </li>
              <li>
                <Link href="/restaurants?category=sushi" className="text-gray-300 hover:text-white transition-colors">
                  Sushi Delivery
                </Link>
              </li>
              <li>
                <Link href="/restaurants?category=chinese" className="text-gray-300 hover:text-white transition-colors">
                  Chinese Food
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-gray-300 hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-300 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © 2024 FoodDelivery. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>Payment Methods:</span>
              <div className="flex space-x-2">
                <span>💳</span>
                <span>📱</span>
                <span>💰</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
