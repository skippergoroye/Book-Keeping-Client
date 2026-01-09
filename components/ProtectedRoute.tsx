'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/login')
      }
    }
  }, [router])

  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (!token) {
      return null
    }
  }

  return <>{children}</>
}

