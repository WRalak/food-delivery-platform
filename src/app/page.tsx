import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
          {/* Hero Section with Background Pattern */}
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 via-transparent to-orange-600/10"></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center">
                <div className="mb-8">
                  <h1 className="text-6xl font-bold bg-gradient-to-r from-orange-600 to-orange-700 bg-clip-text text-transparent mb-6">
                    Delicious Food, Delivered Fast
                  </h1>
                  <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                    Experience the best food delivery service with thousands of restaurants, real-time tracking, and secure payments
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/restaurants">
                      <Button size="lg" className="text-lg px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 shadow-lg transform hover:scale-105 transition-all duration-200">
                        Browse Restaurants
                      </Button>
                    </Link>
                    <Link href="/signup">
                      <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-2 border-orange-300 text-orange-600 hover:border-orange-500 hover:bg-orange-50 transform hover:scale-105 transition-all duration-200">
                        Sign Up Free
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
                <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="text-4xl font-bold text-orange-600 mb-2">10K+</div>
                  <div className="text-gray-600 font-medium">Restaurants</div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="text-4xl font-bold text-orange-600 mb-2">50K+</div>
                  <div className="text-gray-600 font-medium">Happy Customers</div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="text-4xl font-bold text-orange-600 mb-2">30min</div>
                  <div className="text-gray-600 font-medium">Avg Delivery</div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="text-4xl font-bold text-orange-600 mb-2">4.9⭐</div>
                  <div className="text-gray-600 font-medium">App Rating</div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-orange-100 p-3 rounded-xl">
                      <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2v2a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 9l7 7 7-7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Easy Ordering</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Browse menus, customize orders, and checkout in seconds with our intuitive interface
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-orange-100 p-3 rounded-xl">
                      <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h1m-1 4h1M5 12H3m0 0h18m0 0h-18" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6h18M3 18h18" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Real-time Tracking</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Track your order from kitchen to doorstep with live GPS tracking and updates
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-orange-100 p-3 rounded-xl">
                      <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h6m-6 4h6a2 2 0 002-2v-8a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2v-8a2 2 0 00-2-2H6z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8m-4 4h8" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Secure Payments</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Multiple payment options with bank-level security and instant confirmations
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-8 text-white">
                  <h3 className="text-3xl font-bold mb-6">Start Your Food Journey</h3>
                  <p className="text-lg mb-8 opacity-90">
                    Join thousands of satisfied customers enjoying delicious food delivery from their favorite restaurants
                  </p>
                  <div className="space-y-4">
                    <Link href="/signup">
                      <Button size="lg" className="w-full bg-white text-orange-600 hover:bg-gray-50 font-semibold text-lg py-4">
                        Create Free Account
                      </Button>
                    </Link>
                    <Link href="/restaurants">
                      <Button size="lg" variant="outline" className="w-full border-2 border-white text-white hover:bg-white hover:text-orange-600 font-semibold text-lg py-4">
                        Browse Restaurants
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Popular Categories */}
            <div className="bg-gray-50 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                  Explore Popular Cuisines
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                  {[
                    { name: 'Pizza', icon: '🍕', href: '/restaurants?category=pizza', count: '2.5K' },
                    { name: 'Burgers', icon: '🍔', href: '/restaurants?category=burgers', count: '1.8K' },
                    { name: 'Sushi', icon: '🍱', href: '/restaurants?category=sushi', count: '1.2K' },
                    { name: 'Italian', icon: '🍝', href: '/restaurants?category=italian', count: '980' },
                    { name: 'Chinese', icon: '🥡', href: '/restaurants?category=chinese', count: '2.1K' },
                    { name: 'Mexican', icon: '🌮', href: '/restaurants?category=mexican', count: '890' },
                    { name: 'Indian', icon: '🍛', href: '/restaurants?category=indian', count: '650' },
                    { name: 'Thai', icon: '🍜', href: '/restaurants?category=thai', count: '420' },
                  ].map((category) => (
                    <Link
                      key={category.name}
                      href={category.href}
                      className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{category.icon}</div>
                        <div className="font-semibold text-gray-900 mb-1">{category.name}</div>
                        <div className="text-sm text-gray-500">{category.count} places</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
