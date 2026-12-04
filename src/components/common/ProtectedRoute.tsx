import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '@/context/AuthContext'
import { Spinner } from '@/components/ui/EmptyState'

/**
 * Guards owner-only routes. Unauthenticated visitors are redirected to the
 * login page, preserving the intended destination.
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isOwner, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Spinner label="Checking your access…" />
  if (!isOwner) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  return <>{children}</>
}
