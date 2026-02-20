'use client'

import { useState, useEffect } from 'react'

interface ResponsiveWrapperProps {
  children: React.ReactNode
  className?: string
}

export function ResponsiveWrapper({ children, className = '' }: ResponsiveWrapperProps) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      if (typeof window !== 'undefined') {
        setIsMobile(window.innerWidth < 768)
      }
    }

    const handleResize = () => {
      checkMobile()
    }

    window.addEventListener('resize', handleResize)
    checkMobile()

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div className={`${className} ${isMobile ? 'mobile' : 'desktop'}`}>
      {children}
    </div>
  )
}
