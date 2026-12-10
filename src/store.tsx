import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react'
import { posts as seedPosts, type Post } from './data'
import { cloud, unwrap, type PostRow, type CommentRow, type ProfileRow } from './cloud'
import { useAuth } from './useAuth'

export type Role = 'high' | 'college' | null

export type Comment = {
  id: number
  postId: number
  author: string
  avatarHue: string
  body: string
  time: string
  mine: boolean
}

type StoreType = {
  // 身份
  role: Role
  setRole: (r: Role) => void
  loading: boolean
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
  addPost: (p: Omit<Post, 'id' | 'likes' | 'comments' | 'time'>) => Promise<void>
  liked: number[]
  toggleLike: (id: number) => Promise<void>
  saved: number[]
  toggleSave: (id: number) => void
  // 评论
  comments: Comment[]
  loadComments: (postId: number) => Promise<void>
  addComment: (postId: number, body: string) => Promise<void>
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

function rowToPost(r: PostRow): Post {
  const mins = Math.floor((Date.now() - new Date(r.created_at).getTime()) / 60000)
  const time = mins < 1 ? '刚刚' : mins < 60 ? `${mins} 分钟前` : mins < 1440 ? `${Math.floor(mins / 60)} 小时前` : `${Math.floor(mins / 1440)} 天前`
  return {
    id: r.id, author: r.owner_name || '知校用户', school: r.school || '',
    identity: r.identity || '', avatarHue: r.avatar_hue || '#FF4A2B', time,
    topic: r.topic || '校园生活', title: r.title, body: r.body,
    likes: r.likes ?? 0, comments: r.comments ?? 0,
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const uid = user?.id ?? null
  const [loading, setLoading] = useState(false)

  const [role, setRoleState] = useState<Role>(() => load('role', null))
  const [idealSchools, setIdeal] = useState<string[]>(() => load('ideal', ['浙江大学', '南京大学']))
  const [mockScore, setMockScoreState] = useState<number>(() => load('score', 580))
  const [boundSchool, setBoundState] = useState<string | null>(() => load('bound', null))
  const [posts, setPosts] = useState<Post[]>(seedPosts)
  const [liked, setLiked] = useState<number[]>(() => load('liked', []))
  const [saved, setSaved] = useState<number[]>(() => load('saved', []))
  const [comments, setComments] = useState<Comment[]>([])

  const profileLoaded = useRef(false)

  // 本地持久化（未登录时也能用，作为离线缓存）
  useEffect(() => save('role', role), [role])
  useEffect(() => save('ideal', idealSchools), [idealSchools])
  useEffect(() => save('score', mockScore), [mockScore])
  useEffect(() => save('bound', boundSchool), [boundSchool])
  useEffect(() => save('liked', liked), [liked])
  useEffect(() => save('saved', saved), [saved])

  // 登录后：加载云端 profile + 我的点赞 + 全部帖子
  useEffect(() => {
    if (!uid) { profileLoaded.current = false; return }
    let cancelled = false
    ;(async () => {
      setLoading(true)
      try {
        const [profRes, likesRes, postsRes] = await Promise.all([
          cloud.database.from('profiles').select('*').eq('owner_id', uid).maybeSingle(),
          cloud.database.from('likes').select('post_id').eq('owner_id', uid),
          cloud.database.from('posts').select('*').order('created_at', { ascending: false }).limit(100),
        ])
        if (cancelled) return
        const prof = profRes.data as ProfileRow | null
        if (prof) {
          setRoleState((prof.role as Role) ?? null)
          setIdeal(prof.ideal_schools ?? [])
          setMockScoreState(prof.mock_score ?? 580)
          setBoundState(prof.bound_school ?? null)
        }
        setLiked(((likesRes.data as { post_id: number }[] | null) ?? []).map(x => x.post_id))
        const rows = (postsRes.data as PostRow[] | null) ?? []
        if (rows.length) setPosts(rows.map(rowToPost))
        profileLoaded.current = true
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [uid])

  // 同步 profile 到云端（登录后，且已加载过一次，避免初始空态覆盖云端）
  const syncProfile = (patch: Partial<ProfileRow>) => {
    if (!uid || !profileLoaded.current) return
    cloud.database.from('profiles').upsert({
      owner_id: uid,
      nickname: user?.name ?? null,
      ...patch,
    } as never).then(({ error }) => { if (error) console.warn('profile sync failed') })
  }

  const setRole = (r: Role) => { setRoleState(r); syncProfile({ role: r }) }
  const toggleIdeal = (name: string) => setIdeal(prev => {
    const next = prev.includes(name) ? prev.filter(x => x !== name) : [...prev, name]
    syncProfile({ ideal_schools: next })
    return next
  })
  const setMockScore = (n: number) => { setMockScoreState(n); syncProfile({ mock_score: n }) }
  const bindSchool = (name: string) => { setBoundState(name); syncProfile({ bound_school: name }) }

  const addPost: StoreType['addPost'] = async (p) => {
    if (!uid) throw new Error('请先登录')
    const avatar = p.avatarHue || '#FF4A2B'
    const { data, error } = await cloud.database.from('posts').insert({
      owner_name: user?.name || p.author || '知校用户',
      school: p.school, identity: p.identity, avatar_hue: avatar,
      topic: p.topic, title: p.title, body: p.body, board: 'free',
    } as never).select()
    if (error) throw error
    const created = (data as PostRow[] | null)?.[0]
    if (created) setPosts(prev => [rowToPost(created), ...prev])
  }

  const toggleLike = async (id: number) => {
    if (!uid) throw new Error('请先登录')
    const isLiked = liked.includes(id)
    if (isLiked) {
      await cloud.database.from('likes').delete().eq('owner_id', uid).eq('post_id', id)
      setLiked(prev => prev.filter(x => x !== id))
      await cloud.database.rpc('adjust_post_likes', { p_post_id: id, p_delta: -1 } as never)
    } else {
      const { error } = await cloud.database.from('likes').insert({ post_id: id } as never)
      if (error) throw error
      setLiked(prev => [...prev, id])
      await cloud.database.rpc('adjust_post_likes', { p_post_id: id, p_delta: 1 } as never)
    }
    setPosts(prev => prev.map(p => p.id === id ? { ...p, likes: Math.max(0, p.likes + (isLiked ? -1 : 1)) } : p))
  }

  const toggleSave = (id: number) => setSaved(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])

  const loadComments = async (postId: number) => {
    const { data } = await cloud.database.from('comments').select('*').eq('post_id', postId).order('created_at', { ascending: true })
    const rows = (data as CommentRow[] | null) ?? []
    setComments(rows.map(r => {
      const mins = Math.floor((Date.now() - new Date(r.created_at).getTime()) / 60000)
      return {
        id: r.id, postId: r.post_id, author: r.owner_name || '知校用户',
        avatarHue: r.avatar_hue || '#6B8AFF', body: r.body,
        time: mins < 1 ? '刚刚' : mins < 60 ? `${mins}分钟前` : `${Math.floor(mins / 60)}小时前`,
        mine: r.owner_id === uid,
      }
    }))
  }

  const addComment = async (postId: number, body: string) => {
    if (!uid) throw new Error('请先登录')
    const { error } = await cloud.database.from('comments').insert({
      post_id: postId, body,
      owner_name: user?.name || '知校用户', avatar_hue: '#FF4A2B',
    } as never)
    if (error) throw error
    await cloud.database.rpc('adjust_post_comments', { p_post_id: postId, p_delta: 1 } as never)
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: p.comments + 1 } : p))
    await loadComments(postId)
  }

  const reset = () => {
    setRoleState(null); setIdeal(['浙江大学', '南京大学']); setMockScoreState(580)
    setBoundState(null); setPosts(seedPosts); setLiked([]); setSaved([])
  }

  return (
    <StoreContext.Provider value={{
      role, setRole, loading,
      examDate: '2027-06-07',
      idealSchools, toggleIdeal, mockScore, setMockScore,
      boundSchool, bindSchool,
      posts, addPost, liked, toggleLike, saved, toggleSave,
      comments, loadComments, addComment,
      reset,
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

// 导出 unwrap 供需要直接访问的组件使用
export { unwrap }
