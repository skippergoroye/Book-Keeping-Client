'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BookOpen, LogOut, ShoppingCart } from 'lucide-react'

export function Navbar() {
  const router = useRouter()
  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || '{}') : null

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/books" className="flex items-center space-x-2">
            <BookOpen className="h-6 w-6" />
            <span className="text-xl font-bold">Book Storage</span>
          </Link>
          <div className="flex items-center space-x-4">
            {user?.name && (
              <span className="text-sm text-muted-foreground">Welcome, {user.name}</span>
            )}
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

