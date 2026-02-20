import mongoose, { Document, Schema } from 'mongoose'

const restaurantSchema = new Schema({
  name: { type: String, required: true },
  description: String,
  image: String,
  address: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  ownerId: { type: String, required: true, ref: 'User' },
  isActive: { type: Boolean, default: true },
  categories: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

restaurantSchema.pre('save', function(next) {
  this.updatedAt = new Date()
})

export interface IRestaurant extends Document {
  name: string
  description?: string
  image?: string
  address: string
  phone: string
  email: string
  ownerId: string
  isActive: boolean
  categories: string[]
  createdAt: Date
  updatedAt: Date
}

export const Restaurant = mongoose.model<IRestaurant>('Restaurant', restaurantSchema)
