import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { posts as seedPosts, type Post } from './data'

export type Role = 'high' | 'college' | null

type StoreType = {
  role: Role
  setRole: (r: Role) => void
  // 高中生
  examDate: string
  idealSchools: string[]
  toggleIdeal: (name: string) => void
  mockScore: number
  setMockScore: (n: number) => void
  // 大学生
  boundSchool: string | null
  bindSchool: (name: string) => void
  // 论坛
  posts: Post[]
  addPost: (p: Omit<Post, 'id' | 'likes' | 'comments' | 'time'>) => void
  liked: number[]
  toggleLike: (id: number) => void
  saved: number[]
  toggleSave: (id: number) => void
  // 通用
  reset: () => void
}

const StoreContext = createContext<StoreType | null>(null)

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem('zhixiao:' + key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch { return fallback }
}
function save(key: string, v: unknown) {
  try { localStorage.setItem('zhixiao:' + key, JSON.stringify(v)) } catch { /* ignore */ }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>(() => load('role', null))
  const [idealSchools, setIdeal] = useState<string[]>(() => load('ideal', ['浙江大学', '南京大学']))
  const [mockScore, setMockScoreState] = useState<number>(() => load('score', 580))
  const [boundSchool, setBoundState] = useState<string | null>(() => load('bound', null))
  const [posts, setPosts] = useState<Post[]>(() => load('posts', seedPosts))
  const [liked, setLiked] = useState<number[]>(() => load('liked', []))
  const [saved, setSaved] = useState<number[]>(() => load('saved', []))

  useEffect(() => save('role', role), [role])
  useEffect(() => save('ideal', idealSchools), [idealSchools])
  useEffect(() => save('score', mockScore), [mockScore])
  useEffect(() => save('bound', boundSchool), [boundSchool])
  useEffect(() => save('posts', posts), [posts])
  useEffect(() => save('liked', liked), [liked])
  useEffect(() => save('saved', saved), [saved])

  const setRole = (r: Role) => setRoleState(r)
  const toggleIdeal = (name: string) => setIdeal(prev => prev.includes(name) ? prev.filter(x => x !== name) : [...prev, name])
  const setMockScore = (n: number) => setMockScoreState(n)
  const bindSchool = (name: string) => setBoundState(name)
  const addPost: StoreType['addPost'] = (p) => setPosts(prev => [{
    ...p, id: Date.now(), likes: 0, comments: 0, time: '刚刚',
  }, ...prev])
  const toggleLike = (id: number) => setLiked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  const toggleSave = (id: number) => setSaved(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  const reset = () => {
    setRoleState(null); setIdeal(['浙江大学', '南京大学']); setMockScoreState(580)
    setBoundState(null); setPosts(seedPosts); setLiked([]); setSaved([])
  }

  return (
    <StoreContext.Provider value={{
      role, setRole,
      examDate: '2027-06-07',
      idealSchools, toggleIdeal, mockScore, setMockScore,
      boundSchool, bindSchool,
      posts, addPost, liked, toggleLike, saved, toggleSave, reset,
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
