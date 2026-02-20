'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

interface CartIconProps {
  restaurantId: string
  restaurantName: string
}

export function CartIcon({ restaurantId, restaurantName }: CartIconProps) {
  const [cartItems, setCartItems] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // TODO: Fetch actual cart items
    const savedCart = localStorage.getItem(`cart-${restaurantId}`)
    if (savedCart) {
      const cart = JSON.parse(savedCart)
      setCartItems(cart.items?.length || 0)
    }
  }, [restaurantId])

  const handleCheckout = () => {
    // TODO: Navigate to checkout
    console.log('Proceeding to checkout')
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Your Cart</h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-orange-600 hover:text-orange-700"
        >
          {isOpen ? '✕' : '🛒'}
        </button>
      </div>
      
      {isOpen && (
        <div className="space-y-4">
          {cartItems === 0 ? (
            <p className="text-gray-500 text-center py-4">
              Your cart is empty
            </p>
          ) : (
            <>
              <div className="text-sm text-gray-600">
                {cartItems} items from {restaurantName}
              </div>
              
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-500">Subtotal</span>
                  <span className="text-sm font-medium text-gray-900">
                    $0.00
                  </span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-500">Delivery Fee</span>
                  <span className="text-sm font-medium text-gray-900">
                    $2.99
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-orange-600">
                    $2.99
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                <Link href={`/checkout?restaurant=${restaurantId}`}>
                  <Button className="w-full">
                    Proceed to Checkout
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
