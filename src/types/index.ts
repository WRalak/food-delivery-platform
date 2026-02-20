export interface User {
  id: string
  name?: string
  email: string
  role: 'USER' | 'ADMIN' | 'RESTAURANT' | 'DRIVER'
  phone?: string
  address?: string
  image?: string
}

export interface Restaurant {
  id: string
  name: string
  description?: string
  image?: string
  address: string
  phone: string
  email: string
  ownerId: string
  isActive: boolean
  menuItems?: MenuItem[]
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  price: number
  image?: string
  category: string
  isAvailable: boolean
  restaurantId: string
}

export interface Order {
  id: string
  userId: string
  restaurantId: string
  driverId?: string
  status: OrderStatus
  totalAmount: number
  deliveryFee: number
  deliveryAddress: string
  specialInstructions?: string
  estimatedDeliveryTime?: Date
  actualDeliveryTime?: Date
  createdAt: Date
  updatedAt: Date
  user?: User
  restaurant?: Restaurant
  driver?: User
  orderItems?: OrderItem[]
  payment?: Payment
}

export interface OrderItem {
  id: string
  orderId: string
  menuItemId: string
  quantity: number
  price: number
  menuItem?: MenuItem
}

export interface Payment {
  id: string
  orderId: string
  amount: number
  status: PaymentStatus
  stripePaymentIntentId?: string
  createdAt: Date
  updatedAt: Date
}

export type OrderStatus = 
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY_FOR_PICKUP'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'

export type PaymentStatus = 
  | 'PENDING'
  | 'PROCESSING'
  | 'SUCCEEDED'
  | 'FAILED'
  | 'REFUNDED'

export type Role = 'USER' | 'ADMIN' | 'RESTAURANT' | 'DRIVER'

export interface CartItem {
  menuItem: MenuItem
  quantity: number
}

export interface Cart {
  items: CartItem[]
  totalAmount: number
  deliveryFee: number
  restaurantId: string
}
