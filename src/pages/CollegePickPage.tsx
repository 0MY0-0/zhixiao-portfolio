import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import Navbar from '../components/Navbar'
import SpiralCards from '../components/SpiralCards'
import { useStore } from '../store'
import { universities, type University } from '../data'

export default function CollegePickPage() {
  const { bindSchool } = useStore()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)

  const list = useMemo(() => {
    const q = query.trim()
    return q ? universities.filter(u => u.name.includes(q) || u.city.includes(q) || u.en.toLowerCase().includes(q.toLowerCase())) : universities
  }, [query])

  const pick = (u: University) => {
    setSelected(u.id)
    bindSchool(u.name)
    setTimeout(() => navigate('/forum'), 650)
  }

  return (
    <div className="min-h-screen" style={{ background: '#F4F1E8' }}>
      <Navbar items={[{ label: '选择院校', to: '/pick' }]} active="/pick" />

      <div className="container-x pb-24 pt-14">
        <span className="text-[12px] font-bold tracking-[.16em] uppercase" style={{ color: '#FF4A2B' }}>02 — 绑定你的就读院校</span>
        <h1 className="display mt-4 leading-[.9]" style={{ fontSize: 'clamp(44px,8vw,92px)', color: '#111' }}>PICK YOUR CAMPUS</h1>
        <p className="mt-5 text-[16px] max-w-2xl" style={{ color: '#77776F' }}>
          搜索或选择你的大学，账号将带上学校标记，解锁本校论坛。
        </p>

        {/* 搜索框 */}
        <div className="mt-9 flex items-center gap-4 rounded-[3px] px-6" style={{ height: 62, background: '#fff', boxShadow: 'inset 0 0 0 1px #E6E2D8' }}>
          <Search size={21} style={{ color: '#8A8A82' }} />
          <input autoFocus value={query} onChange={e => setQuery(e.target.value)}
            placeholder="搜索大学名称，如「清华大学」「复旦大学」…"
            className="flex-1 bg-transparent outline-none text-[15px]" style={{ color: '#111' }} />
          <span className="hidden sm:block tnum text-[12px]" style={{ color: '#9A968A' }}>覆盖 15 所重点高校</span>
        </div>

        <div className="mt-10 flex items-center gap-3 text-[13px] font-semibold" style={{ color: '#77776F' }}>
          <span className="w-8 h-px" style={{ background: '#FF4A2B' }} />
          {query ? `搜索结果 · ${list.length} 所` : '热门院校 · 点击卡片即绑定'}
        </div>

        {/* 视频式螺旋卡片流 */}
        <div className="mt-3">
          <SpiralCards list={list} onPick={pick} pickedId={selected} />
        </div>

        {/* 绑定说明条 */}
        <div className="mt-10 flex items-center gap-4 rounded-[3px] px-6 py-5" style={{ background: '#111', boxShadow: 'inset 0 0 0 1px #2E2E2E' }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 2l2.4 5 5.6.7-4 3.9 1 5.5L12 14.5 7 17.1l1-5.5-4-3.9L9.6 7 12 2z" fill="#FF4A2B" /></svg>
          <span className="text-[14px]" style={{ color: '#C8C8C0' }}>
            绑定后，你的账号将显示学校标记 —— 即可进入本校论坛与自由论坛发帖交流。
          </span>
        </div>
      </div>
    </div>
  )
}
