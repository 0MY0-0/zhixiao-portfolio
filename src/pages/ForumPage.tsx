import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Heart, Bookmark, MessageCircle, X, Send } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Avatar, SchoolTag } from '../components/ui'
import { useStore } from '../store'
import { topics, mentors, type Post } from '../data'

type Forum = 'school' | 'free'

export default function ForumPage() {
  const { role, boundSchool, posts, addPost, liked, toggleLike, saved, toggleSave } = useStore()
  const [forum, setForum] = useState<Forum>('free')
  const [topic, setTopic] = useState('全部')
  const [query, setQuery] = useState('')
  const [composeOpen, setComposeOpen] = useState(false)
  const [draft, setDraft] = useState({ topic: '校园生活', title: '', body: '' })
  const [toast, setToast] = useState('')

  const mySchool = boundSchool ?? (role === 'high' ? '目标院校' : '自由论坛')

  const filtered = useMemo(() => {
    let list = [...posts]
    if (forum === 'school' && boundSchool) {
      list = list.filter(p => p.school === boundSchool)
    }
    if (topic !== '全部') list = list.filter(p => p.topic === topic)
    if (query.trim()) {
      const q = query.trim()
      list = list.filter(p => p.title.includes(q) || p.body.includes(q) || p.school.includes(q))
    }
    return list
  }, [posts, forum, boundSchool, topic, query])

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2200)
  }

  const submit = () => {
    if (!draft.title.trim() || !draft.body.trim()) { showToast('请填写标题和正文'); return }
    addPost({
      author: role === 'high' ? '我' : '我',
      school: boundSchool ?? '高中生',
      identity: role === 'high' ? '高中生' : '在校大学生',
      avatarHue: '#FF4A2B',
      topic: draft.topic,
      title: draft.title,
      body: draft.body,
    })
    setDraft({ topic: '校园生活', title: '', body: '' })
    setComposeOpen(false)
    showToast('发布成功！')
  }

  return (
    <div className="min-h-screen" style={{ background: '#F4F1E8' }}>
      <Navbar items={[{ label: '论坛', to: '/forum' }, { label: role === 'high' ? '工作台' : '找大学', to: role === 'high' ? '/high' : '/pick' }]} active="/forum" />

      <div className="container-x pb-24 pt-12">
        {/* 标题区 */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-[12px] font-bold tracking-[.16em] uppercase" style={{ color: '#FF4A2B' }}>03 — 交流论坛</span>
            <h1 className="display mt-3 leading-[.9]" style={{ fontSize: 'clamp(48px,9vw,88px)', color: '#111' }}>THE FORUM</h1>
            <p className="mt-4 text-[15px]" style={{ color: '#77776F' }}>以发帖的方式交流 —— 和同校的人聊，也和各校的人聊。</p>
          </div>
          <button className="btn btn-accent" onClick={() => setComposeOpen(true)}><Plus size={18} /> 发帖</button>
        </div>

        {/* 论坛分区 Tab */}
        <div className="mt-10 flex flex-wrap items-center gap-3 border-b border-line pb-5">
          <button onClick={() => setForum('school')}
            className="px-6 py-3 rounded-[3px] text-[14px] font-bold transition-all"
            style={{ background: forum === 'school' ? '#111' : '#fff', color: forum === 'school' ? '#fff' : '#111', border: forum === 'school' ? 'none' : '1px solid #E6E2D8' }}>
            本校论坛{boundSchool ? ` · ${boundSchool}` : role === 'high' ? ' · 加入学校论坛' : ''}
          </button>
          <button onClick={() => setForum('free')}
            className="px-6 py-3 rounded-[3px] text-[14px] font-bold transition-all"
            style={{ background: forum === 'free' ? '#111' : '#fff', color: forum === 'free' ? '#fff' : '#111', border: forum === 'free' ? 'none' : '1px solid #E6E2D8' }}>
            自由论坛
          </button>
          <span className="ml-auto text-[12px]" style={{ color: '#9A9A90' }}>
            {role === 'high' ? '高中生可搜索学校论坛加入，或直接参与自由论坛' : `当前身份：${mySchool}`}
          </span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          {/* 帖子流 */}
          <div>
            {/* 话题筛选 + 搜索 */}
            <div className="flex flex-wrap items-center gap-2.5">
              {topics.slice(0, 6).map(t => (
                <button key={t} onClick={() => setTopic(t)} className={`chip ${topic === t ? 'chip-active' : ''}`}>{t}</button>
              ))}
              <div className="ml-auto flex items-center gap-2 field shrink-0" style={{ width: 200, height: 42 }}>
                <Search size={16} style={{ color: '#A8A49A' }} />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜帖子" className="bg-transparent outline-none w-full text-[13px]" />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3.5">
              {filtered.map((p: Post) => {
                const isLiked = liked.includes(p.id)
                const isSaved = saved.includes(p.id)
                return (
                  <article key={p.id} className="card-paper rounded-[3px] p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        {p.hot && <span className="tag" style={{ background: '#FFF0EC', color: '#FF4A2B' }}>热门</span>}
                        <span className="text-[12px]" style={{ color: '#77776F' }}>{p.topic}</span>
                      </div>
                      <span className="text-[11px]" style={{ color: '#A0A096' }}>{p.time}</span>
                    </div>
                    <h3 className="cn-black mt-3 text-[18px] leading-snug">{p.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed line-clamp-2" style={{ color: '#6B6B63' }}>{p.body}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                      <div className="flex items-center gap-2.5">
                        <Avatar label={p.author} color={p.avatarHue} size={28} />
                        <span className="text-[12px] font-semibold">{p.author}</span>
                        <SchoolTag>{p.school}</SchoolTag>
                      </div>
                      <div className="flex items-center gap-5 text-[12px]" style={{ color: '#9A9A90' }}>
                        <span className="flex items-center gap-1.5"><MessageCircle size={15} /> {p.comments}</span>
                        <button onClick={() => toggleLike(p.id)} className="flex items-center gap-1.5 transition-colors"
                          style={{ color: isLiked ? '#FF4A2B' : '#9A9A90' }}>
                          <Heart size={15} fill={isLiked ? '#FF4A2B' : 'none'} /> {p.likes + (isLiked ? 1 : 0)}
                        </button>
                        <button onClick={() => toggleSave(p.id)} className="flex items-center gap-1.5 transition-colors"
                          style={{ color: isSaved ? '#111' : '#9A9A90' }}>
                          <Bookmark size={15} fill={isSaved ? '#111' : 'none'} /> {isSaved ? '已收藏' : '收藏'}
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
              {filtered.length === 0 && (
                <div className="card-paper rounded-[3px] p-14 text-center">
                  <MessageCircle size={32} className="mx-auto mb-3" style={{ color: '#C9C5B8' }} />
                  <p className="text-[14px]" style={{ color: '#9A9A90' }}>这个分区还没有帖子，来做第一个发言的人吧。</p>
                  <button className="btn btn-ink mt-5" onClick={() => setComposeOpen(true)}>发第一条帖子</button>
                </div>
              )}
            </div>
          </div>

          {/* 右侧栏 */}
          <aside className="flex flex-col gap-5">
            {/* 加入学校论坛 */}
            <div className="card-dark edge-glow rounded-[3px] p-6" style={{ background: '#111' }}>
              <h3 className="cn-black text-[18px] relative z-10">加入学校论坛</h3>
              <p className="relative z-10 mt-2 text-[12px]" style={{ color: '#8A8A82' }}>高中生也能搜索并加入目标学校的论坛。</p>
              <div className="relative z-10 mt-4 flex items-center gap-2 rounded-[3px] px-3" style={{ height: 44, background: '#1C1C1C' }}>
                <Search size={16} style={{ color: '#8A8A82' }} />
                <input placeholder="搜索学校论坛…" className="bg-transparent outline-none text-[13px] w-full" style={{ color: '#fff' }} />
              </div>
            </div>

            {/* 热门话题 */}
            <div className="card-paper rounded-[3px] p-6">
              <h3 className="cn-black text-[18px]">热门话题</h3>
              <div className="mt-4 flex flex-col gap-3.5">
                {['高考志愿填报经验分享', '计算机专业到底值不值得读', '大学军训生存指南', '如何快速融入新集体'].map((t, i) => (
                  <div key={t} className="flex items-center gap-3 text-[13px] cursor-pointer hover:opacity-70">
                    <span className="tnum font-black text-[15px]" style={{ color: i === 0 ? '#FF4A2B' : '#C9C5B8' }}>{String(i + 1).padStart(2, '0')}</span>
                    <span style={{ color: '#44443E' }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 在线学长 */}
            <div className="card-paper rounded-[3px] p-6">
              <h3 className="cn-black text-[18px]">在线学长学姐</h3>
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
          <div className="w-full max-w-xl rounded-[3px] p-7 animate-rise" style={{ background: '#F4F1E8' }}>
            <div className="flex items-center justify-between">
              <h2 className="cn-black text-[24px]">发布新帖</h2>
              <button onClick={() => setComposeOpen(false)} className="p-2 rounded-full hover:bg-cream-deep"><X size={20} /></button>
            </div>
            <p className="mt-1 text-[13px]" style={{ color: '#77776F' }}>以 <b style={{ color: '#111' }}>{mySchool}</b> 的身份发帖</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {topics.slice(1, 6).map(t => (
                <button key={t} onClick={() => setDraft(d => ({ ...d, topic: t }))}
                  className={`chip ${draft.topic === t ? 'chip-active' : ''}`}>{t}</button>
              ))}
            </div>
            <input value={draft.title} onChange={e => setDraft(d => ({ ...d, title: e.target.value }))}
              placeholder="帖子标题" className="field mt-4" style={{ height: 54, fontWeight: 700 }} />
            <textarea value={draft.body} onChange={e => setDraft(d => ({ ...d, body: e.target.value }))}
              placeholder="写下你想分享的内容…" rows={5}
              className="field mt-3 py-3 resize-none" style={{ height: 'auto' }} />
            <div className="mt-5 flex justify-end gap-3">
              <button className="btn btn-ghost" onClick={() => setComposeOpen(false)}>取消</button>
              <button className="btn btn-accent" onClick={submit}><Send size={16} /> 发布</button>
            </div>
          </div>
        </div>
      )}

      {/* 轻提示 */}
      {toast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] px-6 py-3 rounded-[3px] text-[14px] font-bold text-white animate-rise"
          style={{ background: '#111' }}>{toast}</div>
      )}

      <Footer />
    </div>
  )
}
