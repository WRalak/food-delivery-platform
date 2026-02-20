'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/Button'
import { MenuList } from '@/components/storefront/MenuList'

interface Restaurant {
  id: string
  name: string
  description: string
  image: string
  address: string
  phone: string
  email: string
  rating: number
  deliveryTime: string
  deliveryFee: number
  minOrder: number
  cuisine: string[]
  hours: {
    [key: string]: { open: string; close: string }
  }
  reviews: {
    id: string
    userName: string
    rating: number
    comment: string
    date: string
  }[]
}

export default function RestaurantDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    // Mock restaurant data - in real app, fetch from API
    const mockRestaurant: Restaurant = {
      id: params.id as string,
      name: 'Pizza Paradise',
      description: 'Authentic Italian pizza with fresh ingredients',
      image: '/pizza-paradise.jpg',
      address: '123 Main St, City',
      phone: '+1 234-567-8900',
      email: 'info@pizzaparadise.com',
      rating: 4.5,
      deliveryTime: '30-40 min',
      deliveryFee: 2.99,
      minOrder: 15,
      cuisine: ['Italian', 'Pizza'],
      hours: {
        Monday: { open: '11:00', close: '22:00' },
        Tuesday: { open: '11:00', close: '22:00' },
        Wednesday: { open: '11:00', close: '22:00' },
        Thursday: { open: '11:00', close: '22:00' },
        Friday: { open: '11:00', close: '23:00' },
        Saturday: { open: '11:00', close: '23:00' },
        Sunday: { open: '12:00', close: '21:00' }
      },
      reviews: [
        {
          id: '1',
          userName: 'John Doe',
          rating: 5,
          comment: 'Amazing pizza! Fast delivery and great taste.',
          date: '2024-01-15'
        },
        {
          id: '2',
          userName: 'Jane Smith',
          rating: 4,
          comment: 'Good quality pizza, slightly expensive but worth it.',
          date: '2024-01-10'
        }
      ]
    }

    setRestaurant(mockRestaurant)
    setLoading(false)
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
          <p className="mt-4 text-gray-600">Loading restaurant...</p>
        </div>
      </div>
    )
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Restaurant Not Found</h1>
          <Button onClick={() => router.push('/restaurants')}>
            Back to Restaurants
          </Button>
        </div>
      </div>
    )
  }

  const categories = ['all', 'Appetizers', 'Main Course', 'Desserts', 'Beverages']

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Header */}
      <div className="relative h-64 bg-gray-200">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
            <p className="text-lg">{restaurant.description}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Restaurant Info */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{restaurant.name}</h2>
                  <p className="text-gray-600">{restaurant.cuisine.join(', ')}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center">
                    <span className="text-yellow-400">⭐</span>
                    <span className="ml-1 text-lg font-semibold">{restaurant.rating}</span>
                  </div>
                  <p className="text-sm text-gray-600">{restaurant.reviews.length} reviews</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Delivery Time</p>
                  <p className="font-semibold">{restaurant.deliveryTime}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Delivery Fee</p>
                  <p className="font-semibold">${restaurant.deliveryFee}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Min Order</p>
                  <p className="font-semibold">${restaurant.minOrder}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-2">Address</h3>
                <p className="text-gray-600">{restaurant.address}</p>
                <h3 className="font-semibold mb-2 mt-4">Phone</h3>
                <p className="text-gray-600">{restaurant.phone}</p>
              </div>
            </div>

            {/* Menu Categories */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Menu</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-orange-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {category === 'all' ? 'All Items' : category}
                  </button>
                ))}
              </div>

              <MenuList 
                restaurantId={restaurant.id} 
                selectedCategory={selectedCategory}
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Hours */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Business Hours</h3>
              <div className="space-y-2">
                {Object.entries(restaurant.hours).map(([day, hours]) => (
                  <div key={day} className="flex justify-between">
                    <span className="text-gray-600">{day}</span>
                    <span className="font-medium">{hours.open} - {hours.close}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Reviews</h3>
              <div className="space-y-4">
                {restaurant.reviews.map((review) => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{review.userName}</span>
                      <div className="flex items-center">
                        <span className="text-yellow-400">⭐</span>
                        <span className="ml-1">{review.rating}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{review.comment}</p>
                    <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
