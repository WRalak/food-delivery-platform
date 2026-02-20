import mongoose, { Document, Schema } from 'mongoose'

const menuItemSchema = new Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  image: String,
  category: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
  restaurantId: { type: String, required: true, ref: 'Restaurant' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

export interface IMenuItem extends Document {
  name: string
  description?: string
  price: number
  image?: string
  category: string
  isAvailable: boolean
  restaurantId: string
  createdAt: Date
  updatedAt: Date
}

export const MenuItem = mongoose.model<IMenuItem>('MenuItem', menuItemSchema)
