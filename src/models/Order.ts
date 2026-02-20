import mongoose, { Document, Schema } from 'mongoose'

const orderSchema = new Schema({
  userId: { type: String, required: true, ref: 'User' },
  restaurantId: { type: String, required: true, ref: 'Restaurant' },
  driverId: { type: String, ref: 'Driver' },
  status: { 
    type: String, 
    enum: ['PENDING', 'CONFIRMED', 'PREPARING', 'READY_FOR_PICKUP', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'], 
    default: 'PENDING' 
  },
  totalAmount: { type: Number, required: true },
  deliveryFee: { type: Number, default: 2.99 },
  deliveryAddress: { type: String, required: true },
  specialInstructions: String,
  estimatedDeliveryTime: Date,
  actualDeliveryTime: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  
  // Order items
  items: [{
    menuItemId: { type: String, required: true, ref: 'MenuItem' },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true }
  }]
})

export interface IOrder extends Document {
  userId: string
  restaurantId: string
  driverId?: string
  status: 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'READY_FOR_PICKUP' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED'
  totalAmount: number
  deliveryFee: number
  deliveryAddress: string
  specialInstructions?: string
  estimatedDeliveryTime?: Date
  actualDeliveryTime?: Date
  createdAt: Date
  updatedAt: Date
  items: {
    menuItemId: string
    quantity: number
    price: number
  }[]
}

export const Order = mongoose.model<IOrder>('Order', orderSchema)
