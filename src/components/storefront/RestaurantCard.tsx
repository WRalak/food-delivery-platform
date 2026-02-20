import Link from 'next/link'
import { Restaurant } from '@/types'
import { formatCurrency } from '@/lib/utils/formatCurrency'

interface RestaurantCardProps {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link href={`/restaurant/${restaurant.id}`}>
        <div className="cursor-pointer">
          {restaurant.image ? (
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full h-48 object-cover"
            />
          ) : (
            <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400">No image</span>
            </div>
          )}
          
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {restaurant.name}
            </h3>
            
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {restaurant.description}
            </p>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center text-gray-500">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {restaurant.address}
              </div>
              
              {restaurant.menuItems && restaurant.menuItems.length > 0 && (
                <div className="text-orange-600 font-medium">
                  From {formatCurrency(restaurant.menuItems[0].price)}
                </div>
              )}
            </div>
            
            {restaurant.menuItems && restaurant.menuItems.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {restaurant.menuItems.slice(0, 3).map((item) => (
                  <span
                    key={item.id}
                    className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded"
                  >
                    {item.category}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  )
}
