'use client'

import { useEffect } from 'react'
import { signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import LoadingSpinner from '@/components/loading-spinner'

export default function SignOut() {
  const router = useRouter()

  useEffect(() => {
    const performSignOut = async () => {
      await signOut({ redirect: false })
      router.push('/signin')
    }

    performSignOut()
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner />
    </div>
  )
}