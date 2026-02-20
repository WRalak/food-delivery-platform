'use client'

import { useState, useEffect } from 'react'
import { MenuItem as MenuItemType } from '@/types'

// Import the component directly
const MenuItemComponent = require('./MenuItem').MenuItem

interface MenuListProps {
  restaurantId: string
  selectedCategory?: string
}

export function MenuList({ restaurantId, selectedCategory: externalSelectedCategory }: MenuListProps) {
  const [menuItems, setMenuItems] = useState<MenuItemType[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [internalSelectedCategory, setInternalSelectedCategory] = useState<string>('all')
  const [loading, setLoading] = useState(true)

  // Use external selectedCategory if provided, otherwise use internal state
  const currentSelectedCategory = externalSelectedCategory || internalSelectedCategory

  useEffect(() => {
    fetchMenuItems()
  }, [restaurantId])

  const fetchMenuItems = async () => {
    try {
      const response = await fetch(`/api/menu-items?restaurantId=${restaurantId}`)
      if (response.ok) {
        const data = await response.json()
        setMenuItems(data)
        
        // Extract unique categories
        const uniqueCategories = Array.from(new Set(data.map((item: MenuItemType) => item.category || '')))
        setCategories(['all', ...uniqueCategories] as string[])
      }
    } catch (error) {
      console.error('Error fetching menu items:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredItems = currentSelectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === currentSelectedCategory)

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-white p-4 rounded-lg shadow animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div>
      {/* Category Filter - Only show if no external selectedCategory */}
      {!externalSelectedCategory && (
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setInternalSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  currentSelectedCategory === category
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category === 'all' ? 'All Items' : category}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item: MenuItemType) => (
          <div key={item.id}>
            <MenuItemComponent
              item={item}
              restaurantId={restaurantId}
            />
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🍽️</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No items found
          </h3>
          <p className="text-gray-500">
            {currentSelectedCategory === 'all' 
              ? 'This restaurant hasn\'t added any menu items yet.'
              : `No items found in the ${currentSelectedCategory} category.`
            }
          </p>
        </div>
      )}
    </div>
  )
}
