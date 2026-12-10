import { useEffect, useState, useCallback } from 'react'
import { cloud, type CloudUser } from './cloud'

export type AuthState = {
  user: CloudUser | null
  ready: boolean
}

// 全局单例：整个应用共享一份登录态，避免多处订阅
let current: CloudUser | null = null
const listeners = new Set<(u: CloudUser | null) => void>()
let subscribed = false

function ensureSubscribe() {
  if (subscribed) return
  subscribed = true
  cloud.auth.onAuthStateChange((_event, session) => {
    current = session?.user ?? null
    listeners.forEach(fn => fn(current))
  })
}

export function useAuth(): AuthState & { signOut: () => Promise<void> } {
  const [user, setUser] = useState<CloudUser | null>(current)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    ensureSubscribe()
    const fn = (u: CloudUser | null) => setUser(u)
    listeners.add(fn)
    // 主动拉一次当前 session（首屏/刷新恢复）
    cloud.auth.getSession().then(res => {
      current = res.data?.user ?? null
      setUser(current)
      setReady(true)
    }).catch(() => setReady(true))
    return () => { listeners.delete(fn) }
  }, [])

  const signOut = useCallback(async () => {
    await cloud.auth.signOut()
  }, [])

  return { user, ready, signOut }
}
