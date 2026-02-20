import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Food Delivery</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're on a mission to make delicious food from your favorite restaurants available at your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-orange-500 text-4xl mb-4">🍽️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Wide Selection</h3>
            <p className="text-gray-600">
              Choose from hundreds of restaurants and cuisines in your area.
            </p>
          </div>
          <div className="text-center">
            <div className="text-orange-500 text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              Get your food delivered hot and fresh in 30 minutes or less.
            </p>
          </div>
          <div className="text-center">
            <div className="text-orange-500 text-4xl mb-4">💳</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure Payment</h3>
            <p className="text-gray-600">
              Multiple payment options with secure and encrypted transactions.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="prose prose-lg text-gray-600">
            <p className="mb-4">
              Founded in 2024, Food Delivery started with a simple idea: connecting hungry customers with their favorite local restaurants. 
              We noticed that while there were many great restaurants in every neighborhood, getting their food delivered was often complicated and unreliable.
            </p>
            <p className="mb-4">
              Our platform brings together the best restaurants in your area, making it easy to browse menus, place orders, and track deliveries in real-time. 
              Whether you're craving comfort food, trying something new, or ordering for the whole family, we make it simple and convenient.
            </p>
            <p>
              Today, we partner with hundreds of restaurants and work with thousands of delivery drivers to bring you the food you love, 
              right when you want it. We're committed to supporting local businesses while making your life easier.
            </p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}
