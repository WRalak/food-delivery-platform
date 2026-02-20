import mongoose, { Document, Schema } from 'mongoose'

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['USER', 'ADMIN', 'RESTAURANT', 'DRIVER'], 
    default: 'USER' 
  },
  phone: String,
  address: String,
  image: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

userSchema.pre('save', function(next) {
  this.updatedAt = new Date()
})

export interface IUser extends Document {
  name: string
  email: string
  password: string
  role: 'USER' | 'ADMIN' | 'RESTAURANT' | 'DRIVER'
  phone?: string
  address?: string
  image?: string
  createdAt: Date
  updatedAt: Date
}

export const User = mongoose.model<IUser>('User', userSchema)
