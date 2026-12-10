import { createContext, useContext, useRef, useState, type ReactNode } from 'react'
import LoginModal from './components/LoginModal'
import { useAuth } from './useAuth'

type AuthUIContextType = {
  user: ReturnType<typeof useAuth>['user']
  requireAuth: (after?: () => void) => boolean
  openLogin: () => void
  signOut: () => Promise<void>
}

const AuthUIContext = createContext<AuthUIContextType | null>(null)

export function AuthUIProvider({ children }: { children: ReactNode }) {
  const { user, signOut } = useAuth()
  const [open, setOpen] = useState(false)
  const pendingAction = useRef<(() => void) | null>(null)

  const openLogin = () => setOpen(true)

  const requireAuth = (after?: () => void) => {
    if (user) { after?.(); return true }
    pendingAction.current = after ?? null
    setOpen(true)
    return false
  }

  const onSuccess = () => {
    setOpen(false)
    const action = pendingAction.current
    pendingAction.current = null
    if (action) setTimeout(action, 50)
  }

  return (
    <AuthUIContext.Provider value={{ user, requireAuth, openLogin, signOut }}>
      {children}
      {open && <LoginModal onClose={() => { setOpen(false); pendingAction.current = null }} onSuccess={onSuccess} />}
    </AuthUIContext.Provider>
  )
}

export function useAuthUI() {
  const ctx = useContext(AuthUIContext)
  if (!ctx) throw new Error('useAuthUI must be used within AuthUIProvider')
  return ctx
}
