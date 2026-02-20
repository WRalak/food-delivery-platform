'use client'

import { useState } from 'react'

export default function TestCategories() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [items, setItems] = useState([
    { id: '1', name: 'Pizza', category: 'Italian', price: 12.99, image: '/pizza.jpg' },
    { id: '2', name: 'Burger', category: 'American', price: 9.99, image: '/burger.jpg' },
    { id: '3', name: 'Pasta', category: 'Italian', price: 14.99, image: '/pasta.jpg' },
    { id: '4', name: 'Sushi', category: 'Japanese', price: 18.99, image: '/sushi.jpg' },
    { id: '5', name: 'Tacos', category: 'Mexican', price: 8.99, image: '/tacos.jpg' },
    { id: '6', name: 'Curry', category: 'Indian', price: 16.99, image: '/curry.jpg' },
    { id: '7', name: 'Salad', category: 'Healthy', price: 7.99, image: '/salad.jpg' },
    { id: '8', name: 'Dessert', category: 'Dessert', price: 6.99, image: '/dessert.jpg' },
  ])

  const categories = ['all', 'Italian', 'American', 'Japanese', 'Mexican', 'Indian', 'Healthy', 'Dessert']

  const filteredItems = selectedCategory === 'all' 
    ? items 
    : items.filter(item => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Category Test</h1>
        
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Filter by Category</h2>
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
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {selectedCategory === 'all' ? 'All Items' : `${selectedCategory} Items`} ({filteredItems.length} items)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow p-6">
              <div className="text-lg font-medium text-gray-900 mb-2">{item.name}</div>
              <div className="text-sm text-gray-600 mb-2">{item.category}</div>
              <div className="text-2xl font-bold text-orange-600">${item.price}</div>
              <div className="text-sm text-gray-500">Category: {item.category}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
