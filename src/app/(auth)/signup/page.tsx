'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { SignupForm } from '@/components/forms/SignupForm'

export default function SignupPage() {
  const { data: session } = useSession()
  const router = useRouter()

  // Redirect authenticated users
  useEffect(() => {
    if (session) {
      router.push('/dashboard')
    }
  }, [session, router])

  const handleSignupSuccess = () => {
    router.push('/login?message=signup-success')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
          <p className="mt-2 text-gray-600">Join our food delivery platform</p>
        </div>
        
        <div className="bg-white shadow-lg rounded-lg p-8">
          <SignupForm onSuccess={handleSignupSuccess} />
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <a href="/login" className="text-orange-600 hover:text-orange-500 font-medium">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
