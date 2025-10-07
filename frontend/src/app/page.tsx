'use client'

import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import Dashboard from '@/components/dashboard'
import LoadingSpinner from '@/components/loading-spinner'

export default function Home() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return <LoadingSpinner />
  }

  if (!session) {
    redirect('/signin')
  }

  return <Dashboard />
}