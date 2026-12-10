import { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Heart, Bookmark, MessageCircle, X, Send, Loader2, MessageSquareText } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Avatar, SchoolTag } from '../components/ui'
import { useStore, type Comment } from '../store'
import { useAuthUI } from '../AuthUI'
import { topics, mentors, type Post } from '../data'

type Forum = 'school' | 'free'

export default function ForumPage() {
  const { role, boundSchool, posts, addPost, liked, toggleLike, saved, toggleSave, comments, loadComments, addComment } = useStore()
  const { user, requireAuth } = useAuthUI()
  const [forum, setForum] = useState<Forum>('free')
  const [topic, setTopic] = useState('全部')
  const [query, setQuery] = useState('')
  const [composeOpen, setComposeOpen] = useState(false)
  const [draft, setDraft] = useState({ topic: '校园生活', title: '', body: '' })
  const [toast, setToast] = useState('')
  const [sending, setSending] = useState(false)
  const [detailPost, setDetailPost] = useState<Post | null>(null)
  const [commentText, setCommentText] = useState('')
  const [loadingComments, setLoadingComments] = useState(false)

  const mySchool = boundSchool ?? (role === 'high' ? '目标院校' : '自由论坛')

  const filtered = useMemo(() => {
    let list = [...posts]
    if (forum === 'school' && boundSchool) list = list.filter(p => p.school === boundSchool)
    if (topic !== '全部') list = list.filter(p => p.topic === topic)
    if (query.trim()) {
      const q = query.trim()
      list = list.filter(p => p.title.includes(q) || p.body.includes(q) || p.school.includes(q))
    }
    return list
  }, [posts, forum, boundSchool, topic, query])

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 2200) }

  const openCompose = () => requireAuth(() => setComposeOpen(true))

  const submit = async () => {
    if (!draft.title.trim() || !draft.body.trim()) { showToast('请填写标题和正文'); return }
    setSending(true)
    try {
      await addPost({
        author: user?.name || '我',
        school: boundSchool ?? (role === 'high' ? '高中生' : '在校大学生'),
        identity: role === 'high' ? '高中生' : '在校大学生',
        avatarHue: '#FF4A2B',
        topic: draft.topic, title: draft.title.trim(), body: draft.body.trim(),
      })
      setDraft({ topic: '校园生活', title: '', body: '' })
      setComposeOpen(false)
      showToast('发布成功！已同步到云端')
    } catch { showToast('发布失败，请检查网络后重试') }
    finally { setSending(false) }
  }

  const doLike = (id: number) => requireAuth(() => {
    toggleLike(id).catch(() => showToast('操作失败，请重试'))
  })

  const openDetail = (p: Post) => {
    setDetailPost(p)
    setLoadingComments(true)
    requireAuth(() => {}) // 提醒登录才能参与，但浏览可见
    loadComments(p.id).finally(() => setLoadingComments(false))
  }

  const submitComment = async () => {
    if (!detailPost || !commentText.trim()) return
    try {
      await addComment(detailPost.id, commentText.trim())
      setCommentText('')
      showToast('评论已发布')
    } catch { showToast('评论失败，请重试') }
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      <Navbar items={[{ label: '论坛', to: '/forum' }, { label: role === 'high' ? '工作台' : '找大学', to: role === 'high' ? '/high' : '/pick' }]} active="/forum" />

      <div className="container-x pb-24 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-[12px] font-bold tracking-[.16em] uppercase" style={{ color: 'var(--accent)' }}>03 — 交流论坛</span>
            <h1 className="display mt-3 leading-[.9]" style={{ fontSize: 'clamp(48px,9vw,88px)', color: 'var(--ink)' }}>THE FORUM</h1>
            <p className="mt-4 text-[15px]" style={{ color: 'var(--ink-2)' }}>以发帖的方式交流 —— 和同校的人聊，也和各校的人聊。所有内容云端实时同步。</p>
          </div>
          <button className="btn btn-accent" onClick={openCompose}><Plus size={18} /> 发帖</button>
        </div>

        {/* 分区 Tab */}
        <div className="mt-10 flex flex-wrap items-center gap-3 border-b pb-5" style={{ borderColor: 'var(--line)' }}>
          <button onClick={() => setForum('school')}
            className={`rounded-full px-6 py-3 text-[14px] font-semibold transition-all ${forum === 'school' ? 'btn-ink' : ''}`}
            style={forum === 'school' ? {} : { background: '#fff', color: 'var(--ink)', border: '1px solid var(--line)' }}>
            本校论坛{boundSchool ? ` · ${boundSchool}` : role === 'high' ? ' · 加入学校论坛' : ''}
          </button>
          <button onClick={() => setForum('free')}
            className={`rounded-full px-6 py-3 text-[14px] font-semibold transition-all ${forum === 'free' ? 'btn-ink' : ''}`}
            style={forum === 'free' ? {} : { background: '#fff', color: 'var(--ink)', border: '1px solid var(--line)' }}>
            自由论坛
          </button>
          <span className="ml-auto text-[12px]" style={{ color: 'var(--ink-3)' }}>
            {role === 'high' ? '高中生可参与自由论坛' : `当前身份：${mySchool}`}
          </span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              {topics.slice(0, 6).map(t => (
                <button key={t} onClick={() => setTopic(t)} className={`chip ${topic === t ? 'chip-active' : ''}`}>{t}</button>
              ))}
              <div className="ml-auto flex items-center gap-2 field shrink-0" style={{ width: 200, height: 44 }}>
                <Search size={16} style={{ color: 'var(--ink-3)' }} />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜帖子" className="bg-transparent outline-none w-full text-[13px]" />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3.5">
              {filtered.map((p: Post) => {
                const isLiked = liked.includes(p.id)
                const isSaved = saved.includes(p.id)
                return (
                  <article key={p.id} className="card-paper rounded-[20px] p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        {p.hot && <span className="tag" style={{ background: '#FFF0EC', color: '#FF4A2B' }}>热门</span>}
                        <span className="text-[12px]" style={{ color: 'var(--ink-2)' }}>{p.topic}</span>
                      </div>
                      <span className="text-[11px]" style={{ color: 'var(--ink-3)' }}>{p.time}</span>
                    </div>
                    <h3 className="font-bold mt-3 text-[18px] leading-snug" style={{ color: 'var(--ink)' }}>{p.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed line-clamp-2" style={{ color: 'var(--ink-2)' }}>{p.body}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                      <div className="flex items-center gap-2.5">
                        <Avatar label={p.author} color={p.avatarHue} size={28} />
                        <span className="text-[12px] font-semibold">{p.author}</span>
                        <SchoolTag>{p.school}</SchoolTag>
                      </div>
                      <div className="flex items-center gap-5 text-[12px]" style={{ color: 'var(--ink-3)' }}>
                        <button onClick={() => openDetail(p)} className="flex items-center gap-1.5 hover:opacity-70" title="查看/评论">
                          <MessageCircle size={15} /> {p.comments}
                        </button>
                        <button onClick={() => doLike(p.id)} className="flex items-center gap-1.5 transition-colors"
                          style={{ color: isLiked ? '#FF4A2B' : 'var(--ink-3)' }}>
                          <Heart size={15} fill={isLiked ? '#FF4A2B' : 'none'} /> {p.likes}
                        </button>
                        <button onClick={() => toggleSave(p.id)} className="flex items-center gap-1.5 transition-colors"
                          style={{ color: isSaved ? 'var(--ink)' : 'var(--ink-3)' }}>
                          <Bookmark size={15} fill={isSaved ? 'var(--ink)' : 'none'} /> {isSaved ? '已收藏' : '收藏'}
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
              {filtered.length === 0 && (
                <div className="card-paper rounded-[20px] p-14 text-center">
                  <MessageCircle size={32} className="mx-auto mb-3" style={{ color: 'var(--ink-3)' }} />
                  <p className="text-[14px]" style={{ color: 'var(--ink-3)' }}>这个分区还没有帖子，来做第一个发言的人吧。</p>
                  <button className="btn btn-ink mt-5" onClick={openCompose}>发第一条帖子</button>
                </div>
              )}
            </div>
          </div>

          <aside className="flex flex-col gap-5">
            <div className="card-dark edge-glow rounded-[22px] p-6">
              <h3 className="font-bold text-[18px] relative z-10">加入学校论坛</h3>
              <p className="relative z-10 mt-2 text-[12px]" style={{ color: '#A1A1A6' }}>高中生也能搜索并加入目标学校的论坛。</p>
              <div className="relative z-10 mt-4 flex items-center gap-2 rounded-full px-4" style={{ height: 44, background: 'rgba(255,255,255,.08)' }}>
                <Search size={16} style={{ color: '#98989D' }} />
                <input placeholder="搜索学校论坛…" className="bg-transparent outline-none text-[13px] w-full" style={{ color: '#fff' }} />
              </div>
            </div>

            <div className="card-paper rounded-[20px] p-6">
              <h3 className="font-bold text-[18px]" style={{ color: 'var(--ink)' }}>热门话题</h3>
              <div className="mt-4 flex flex-col gap-3.5">
                {['高考志愿填报经验分享', '计算机专业到底值不值得读', '大学军训生存指南', '如何快速融入新集体'].map((t, i) => (
                  <div key={t} className="flex items-center gap-3 text-[13px] cursor-pointer hover:opacity-70">
                    <span className="tnum font-black text-[15px]" style={{ color: i === 0 ? '#FF4A2B' : 'var(--ink-3)' }}>{String(i + 1).padStart(2, '0')}</span>
                    <span style={{ color: 'var(--ink-2)' }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-paper rounded-[20px] p-6">
              <h3 className="font-bold text-[18px]" style={{ color: 'var(--ink)' }}>在线学长学姐</h3>
              <div className="mt-4 flex flex-col gap-4">
                {mentors.filter(m => m.online).slice(0, 4).map(m => (
                  <div key={m.name} className="flex items-center gap-3">
                    <Avatar label={m.name} color={m.avatarHue} size={36} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-semibold truncate">{m.name} · {m.school}</div>
                      <div className="text-[11px]" style={{ color: '#1E9E6A' }}>● 在线答疑</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* 发帖弹窗 */}
      {composeOpen && (
        <div className="overlay" onClick={e => { if (e.target === e.currentTarget) setComposeOpen(false) }}>
          <div className="w-full max-w-xl rounded-[28px] p-8 animate-rise" style={{ background: '#fff', boxShadow: '0 40px 100px -40px rgba(0,0,0,.5)' }}>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-[24px]" style={{ color: 'var(--ink)' }}>发布新帖</h2>
              <button onClick={() => setComposeOpen(false)} className="p-2 rounded-full hover:bg-black/5" aria-label="关闭"><X size={20} /></button>
            </div>
            <p className="mt-1 text-[13px]" style={{ color: 'var(--ink-2)' }}>以 <b style={{ color: 'var(--ink)' }}>{mySchool}</b> 的身份发帖到自由论坛</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {topics.slice(1, 6).map(t => (
                <button key={t} onClick={() => setDraft(d => ({ ...d, topic: t }))} className={`chip ${draft.topic === t ? 'chip-active' : ''}`}>{t}</button>
              ))}
            </div>
            <input value={draft.title} onChange={e => setDraft(d => ({ ...d, title: e.target.value }))}
              placeholder="帖子标题" className="field mt-4" style={{ fontWeight: 700 }} />
            <textarea value={draft.body} onChange={e => setDraft(d => ({ ...d, body: e.target.value }))}
              placeholder="写下你想分享的内容…" rows={5} className="field mt-3 py-3 resize-none" style={{ height: 'auto' }} />
            <div className="mt-5 flex justify-end gap-3">
              <button className="btn btn-ghost" onClick={() => setComposeOpen(false)}>取消</button>
              <button className="btn btn-accent" onClick={submit} disabled={sending}>
                {sending ? <Loader2 size={16} className="animate-spin" /> : <><Send size={16} /> 发布</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 帖子详情 + 评论抽屉 */}
      {detailPost && (
        <div className="overlay" onClick={e => { if (e.target === e.currentTarget) setDetailPost(null) }}>
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[28px] animate-rise" style={{ background: '#fff', boxShadow: '0 40px 100px -40px rgba(0,0,0,.5)' }}>
            <div className="sticky top-0 z-10 px-8 py-6 border-b flex items-center justify-between" style={{ background: '#fff', borderColor: 'var(--line)' }}>
              <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: 'var(--ink-2)' }}>
                <MessageSquareText size={17} /> 帖子详情 · {detailPost.comments} 条评论
              </div>
              <button onClick={() => setDetailPost(null)} className="p-2 rounded-full hover:bg-black/5" aria-label="关闭"><X size={20} /></button>
            </div>
            <div className="px-8 py-7">
              <span className="tag" style={{ background: 'var(--surface)', color: 'var(--ink-2)' }}>{detailPost.topic}</span>
              <h2 className="font-bold text-[24px] leading-snug mt-3" style={{ color: 'var(--ink)' }}>{detailPost.title}</h2>
              <div className="flex items-center gap-2.5 mt-4">
                <Avatar label={detailPost.author} color={detailPost.avatarHue} size={30} />
                <span className="text-[13px] font-semibold">{detailPost.author}</span>
                <SchoolTag>{detailPost.school}</SchoolTag>
                <span className="text-[12px] ml-auto" style={{ color: 'var(--ink-3)' }}>{detailPost.time}</span>
              </div>
              <p className="mt-5 text-[14px] leading-[1.9] whitespace-pre-wrap" style={{ color: 'var(--ink-2)' }}>{detailPost.body}</p>

              <div className="mt-8 border-t pt-6" style={{ borderColor: 'var(--line)' }}>
                <h3 className="font-bold text-[16px]" style={{ color: 'var(--ink)' }}>评论</h3>
                {loadingComments ? (
                  <div className="py-8 text-center"><Loader2 size={20} className="inline animate-spin" style={{ color: 'var(--ink-3)' }} /></div>
                ) : comments.length ? (
                  <div className="mt-4 flex flex-col gap-4">
                    {comments.map(c => (
                      <div key={c.id} className="flex gap-3">
                        <Avatar label={c.author} color={c.avatarHue} size={32} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-semibold">{c.author}</span>
                            {c.mine && <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'var(--surface)', color: 'var(--ink-3)' }}>我</span>}
                            <span className="text-[11px]" style={{ color: 'var(--ink-3)' }}>{c.time}</span>
                          </div>
                          <p className="text-[13px] mt-1 leading-relaxed" style={{ color: 'var(--ink-2)' }}>{c.body}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-[13px]" style={{ color: 'var(--ink-3)' }}>还没有评论，来说说你的看法。</p>
                )}
              </div>
            </div>
            <div className="sticky bottom-0 px-8 py-5 border-t flex gap-3" style={{ background: '#fff', borderColor: 'var(--line)' }}>
              <input value={commentText} onChange={e => setCommentText(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') submitComment() }}
                placeholder={user ? '写下你的评论…' : '登录后参与评论'}
                className="field !mt-0 flex-1" />
              <button className="btn btn-ink !px-5" onClick={() => requireAuth(submitComment)}>
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] px-6 py-3 rounded-full text-[14px] font-semibold text-white animate-rise"
          style={{ background: 'var(--ink)', boxShadow: '0 12px 30px -12px rgba(0,0,0,.5)' }}>{toast}</div>
      )}

      <Footer />
    </div>
  )
}
