import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { UniversityLogo } from '../components/ui'
import { useStore } from '../store'
import { universities, regions, regionScores, defaultRegionScores, encouragement } from '../data'

function daysUntil(dateStr: string) {
  const target = new Date(dateStr + 'T00:00:00')
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86400000))
}

export default function HighSchoolPage() {
  const { examDate, idealSchools, toggleIdeal, mockScore, setMockScore } = useStore()
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('浙江省')
  const [regionOpen, setRegionOpen] = useState(false)
  const days = daysUntil(examDate)
  const enc = encouragement(days)

  const results = useMemo(() => {
    const q = query.trim()
    let list = universities
    if (q) list = list.filter(u => u.name.includes(q) || u.city.includes(q))
    return list.filter(u => u.minScore <= mockScore + 40).slice(0, 6)
  }, [query, mockScore])

  const scoreRows = regionScores[region] ?? defaultRegionScores

  return (
    <div className="min-h-screen" style={{ background: '#F4F1E8' }}>
      <Navbar items={[{ label: '工作台', to: '/high' }, { label: '找大学', to: '/high' }, { label: '分数线', to: '/high' }, { label: '论坛', to: '/forum' }]} active="/high" />

      <div className="container-x pb-20 pt-10">
        {/* 倒计时 Hero */}
        <div className="card-dark noise edge-glow rounded-[3px] p-8 md:p-12" style={{ background: '#111' }}>
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-[14px] font-semibold text-[#A8A8A0]">距离 {examDate.slice(0, 4)} 年高考还有</span>
            </div>
            <span className="text-[13px] tnum" style={{ color: '#6B6B63' }}>{examDate.replace(/-/g, '.')}</span>
          </div>
          <div className="relative z-10 mt-4 flex items-end gap-4">
            <span className="display tnum leading-none" style={{ fontSize: 'clamp(96px,18vw,190px)', color: '#FF4A2B' }}>{days}</span>
            <span className="cn-black text-[34px] mb-4">天</span>
          </div>
          <p className="relative z-10 mt-4 max-w-2xl text-[17px] leading-relaxed" style={{ color: '#E8E8E2' }}>{enc.quote}</p>
          <div className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-bold tracking-wide"
            style={{ background: 'rgba(255,74,43,.14)', color: '#FF4A2B' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#FF4A2B' }} />
            {enc.tag}　·　{enc.sub}
          </div>
        </div>

        {/* 查找院校 + 理想院校 */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <section>
            <h2 className="cn-black text-[26px]">按你的分数，找到够得着的大学</h2>
            <p className="mt-1.5 text-[13px]" style={{ color: '#77776F' }}>输入分数与地区快速筛选；看到心仪的，一键加入理想院校。</p>

            <div className="card-paper mt-6 rounded-[3px] p-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-3 field">
                  <Search size={18} className="shrink-0" style={{ color: '#A8A49A' }} />
                  <input value={query} onChange={e => setQuery(e.target.value)}
                    placeholder="搜索大学名称，如「浙江大学」" className="bg-transparent outline-none w-full text-[14px]" />
                </div>
                <button className="btn btn-accent shrink-0">查大学 <ArrowUpRight size={16} /></button>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="relative">
                  <button onClick={() => setRegionOpen(v => !v)} className="chip gap-2">
                    {region} <ChevronDown size={14} />
                  </button>
                  {regionOpen && (
                    <div className="absolute z-20 mt-2 w-40 rounded-[3px] border border-line bg-white p-1.5 shadow-xl">
                      {regions.map(r => (
                        <button key={r} onClick={() => { setRegion(r); setRegionOpen(false) }}
                          className="block w-full rounded px-3 py-2 text-left text-[13px] hover:bg-cream" style={{ color: '#111' }}>{r}</button>
                      ))}
                    </div>
                  )}
                </div>
                <label className="chip gap-2 cursor-pointer">
                  我的分数
                  <input type="number" value={mockScore} onChange={e => setMockScore(Number(e.target.value) || 0)}
                    className="w-12 bg-transparent font-bold outline-none" style={{ color: '#111' }} />
                </label>
                <span className="chip cursor-default">理科</span>
              </div>
              <div className="mt-5 border-t border-line pt-4 text-[12px]" style={{ color: '#77776F' }}>
                找到 <b style={{ color: '#111' }}>{results.length}</b> 所匹配大学　·　点击 ★ 加入理想院校
              </div>
            </div>

            {/* 搜索结果列表 */}
            <div className="mt-4 flex flex-col gap-2.5">
              {results.map(u => {
                const inIdeal = idealSchools.includes(u.name)
                return (
                  <div key={u.id} className="card-paper rounded-[3px] px-5 py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-11 h-11 shrink-0 rounded-[3px] flex items-center justify-center"
                        style={{ background: u.color }}>
                        <UniversityLogo src={u.logo} name={u.name} accent={u.accent} size={30} dark />
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-[15px] truncate">{u.name}</div>
                        <div className="text-[12px]" style={{ color: '#9A9A90' }}>{u.city} · {u.tags.join(' / ')}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="tnum text-[13px] font-semibold" style={{ color: '#111' }}>{u.minScore}<span className="text-[11px] font-normal" style={{ color: '#9A9A90' }}> 分</span></span>
                      <button onClick={() => toggleIdeal(u.name)} title={inIdeal ? '取消理想院校' : '加入理想院校'}
                        className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                        style={{ background: inIdeal ? '#FFF0EC' : '#F4F1E8' }}>
                        <Star size={17} fill={inIdeal ? '#FF4A2B' : 'none'} style={{ color: inIdeal ? '#FF4A2B' : '#9A9A90' }} />
                      </button>
                    </div>
                  </div>
                )
              })}
              {results.length === 0 && (
                <div className="card-paper rounded-[3px] p-10 text-center text-[14px]" style={{ color: '#9A9A90' }}>
                  没有匹配的大学，试试调高分数或换个关键词。
                </div>
              )}
            </div>
          </section>

          {/* 理想院校 */}
          <section>
            <div className="card-dark edge-glow rounded-[3px] p-7" style={{ background: '#111' }}>
              <div className="relative z-10 flex items-center justify-between">
                <h3 className="cn-black text-[20px]">我的理想院校</h3>
                <Star size={18} fill="#FF4A2B" style={{ color: '#FF4A2B' }} />
              </div>
              <p className="relative z-10 mt-2 text-[12px]" style={{ color: '#8A8A82' }}>点击搜索结果里的 ★ 添加，随时回来对比。</p>
              <div className="relative z-10 mt-6 flex flex-col gap-2.5">
                {idealSchools.map(name => {
                  const u = universities.find(x => x.name === name)
                  return (
                    <div key={name} className="flex items-center justify-between rounded-[3px] px-4 py-3.5" style={{ background: '#1C1C1C' }}>
                      <span className="flex items-center gap-2 text-[14px] font-semibold"><Star size={14} fill="#FF4A2B" style={{ color: '#FF4A2B' }} />{name}</span>
                      <span className="tnum text-[12px]" style={{ color: '#FF4A2B' }}>{u?.minScore ?? '—'} 分</span>
                    </div>
                  )
                })}
                {idealSchools.length === 0 && <div className="text-[13px] py-6 text-center" style={{ color: '#6B6B63' }}>还没有添加理想院校</div>}
              </div>
              <Link to="/forum" className="relative z-10 btn btn-accent w-full mt-6">
                去论坛问问学长学姐 <MessageCircle size={16} />
              </Link>
            </div>
          </section>
        </div>

        {/* 分数线对比 */}
        <section className="mt-14">
          <h2 className="cn-black text-[26px]">近两年录取分数线对比</h2>
          <p className="mt-1.5 text-[13px]" style={{ color: '#77776F' }}>先选地区，再看各大学在该省前两年的投档线与位次变化。</p>

          <div className="card-paper rounded-[3px] mt-6 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="relative">
                <button onClick={() => setRegionOpen(v => !v)} className="chip gap-2">
                  {region} <ChevronDown size={14} />
                </button>
                {regionOpen && (
                  <div className="absolute z-20 mt-2 w-40 rounded-[3px] border border-line bg-white p-1.5 shadow-xl">
                    {regions.map(r => (
                      <button key={r} onClick={() => { setRegion(r); setRegionOpen(false) }}
                        className="block w-full rounded px-3 py-2 text-left text-[13px] hover:bg-cream" style={{ color: '#111' }}>{r}</button>
                    ))}
                  </div>
                )}
              </div>
              <span className="text-[11px]" style={{ color: '#A0A096' }}>数据来源：各省教育考试院 · 示例数据</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left" style={{ minWidth: 640 }}>
                <thead>
                  <tr style={{ background: '#111', color: '#fff' }}>
                    <th className="px-6 py-3.5 text-[12px] font-semibold">大学</th>
                    <th className="px-6 py-3.5 text-[12px] font-semibold tnum">2025 投档线 / 位次</th>
                    <th className="px-6 py-3.5 text-[12px] font-semibold tnum">2024 投档线 / 位次</th>
                    <th className="px-6 py-3.5 text-[12px] font-semibold">变化</th>
                  </tr>
                </thead>
                <tbody>
                  {scoreRows.map((r, i) => {
                    const diff = r.y2025 - r.y2024
                    return (
                      <tr key={r.school} className="border-b border-line" style={{ background: i % 2 === 0 ? '#F7F5EF' : '#fff' }}>
                        <td className="px-6 py-4 text-[14px] font-bold">{r.school}</td>
                        <td className="px-6 py-4 tnum text-[14px]">{r.y2025} <span style={{ color: '#A0A096' }}>/ {r.rank2025.toLocaleString()}</span></td>
                        <td className="px-6 py-4 tnum text-[14px]">{r.y2024} <span style={{ color: '#A0A096' }}>/ {r.rank2024.toLocaleString()}</span></td>
                        <td className="px-6 py-4 tnum text-[14px] font-bold" style={{ color: diff >= 0 ? '#FF4A2B' : '#1E9E6A' }}>
                          {diff >= 0 ? `↑ +${diff}` : `↓ ${diff}`}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
