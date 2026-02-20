'use client'

import { useState } from 'react'
import { MenuItem as MenuItemType } from '@/types'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils/formatCurrency'

interface MenuItemProps {
  item: MenuItemType
  restaurantId: string
}

export function MenuItem({ item, restaurantId }: MenuItemProps) {
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    // TODO: Implement cart functionality
    console.log(`Adding ${quantity}x ${item.name} to cart`)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {item.image && (
        <div className="h-48 w-full">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
            {item.description && (
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {item.description}
              </p>
            )}
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-orange-600">
              {formatCurrency(item.price)}
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Qty:</span>
            <div className="flex items-center">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-l border border-gray-300 flex items-center justify-center hover:bg-gray-50"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-12 h-8 text-center border-t border-b border-gray-300 focus:outline-none focus:ring-0 focus:border-orange-500"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-r border border-gray-300 flex items-center justify-center hover:bg-gray-50"
              >
                +
              </button>
            </div>
          </div>
          
          <Button
            onClick={handleAddToCart}
            disabled={!item.isAvailable}
            className="flex-1 ml-4"
          >
            {item.isAvailable ? 'Add to Cart' : 'Unavailable'}
          </Button>
        </div>
      </div>
    </div>
  )
}
