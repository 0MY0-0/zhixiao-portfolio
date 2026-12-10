import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Check, ArrowRight, Pause, Play } from 'lucide-react'
import { UniversityLogo } from './ui'
import type { University } from '../data'

// 视频里的关键几何：焦点卡在中间，左右各一张深色卡，
// 更远的卡片沿环线分别绕到「右上」和「左下」，形成螺旋。
const SLOTS: Record<number, { x: number; y: number; rotate: number; scale: number; opacity: number }> = {
  0: { x: 0, y: 0, rotate: -3, scale: 1, opacity: 1 },
  1: { x: 212, y: 62, rotate: 5, scale: .94, opacity: 1 },
  '-1': { x: -212, y: -46, rotate: -6, scale: .94, opacity: 1 },
  2: { x: 118, y: 152, rotate: -9, scale: .84, opacity: .62 },
  '-2': { x: 286, y: -128, rotate: 8, scale: .84, opacity: .62 },
  3: { x: -74, y: 208, rotate: -12, scale: .74, opacity: .42 },
  '-3': { x: 408, y: -196, rotate: 11, scale: .74, opacity: .38 },
  4: { x: -254, y: 252, rotate: -14, scale: .66, opacity: .26 },
  '-4': { x: 510, y: -252, rotate: 14, scale: .66, opacity: .22 },
}

export default function SpiralCards({
  list, onPick, pickedId,
}: {
  list: University[]
  onPick: (u: University) => void
  pickedId: string | null
}) {
  const [focus, setFocus] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hover, setHover] = useState(false)
  const [compact, setCompact] = useState(() => typeof window !== 'undefined' && window.innerWidth < 700)
  const n = list.length
  const geo = compact ? 0.68 : 1

  useEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 700)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => { setFocus(Math.floor(n / 2)) }, [n])

  const move = useCallback((dir: number) => {
    setAuto(false)
    setFocus(f => n ? (f + dir + n) % n : 0)
  }, [n])

  // 自动旋转：复刻视频里卡片自己缓缓流转的感觉；用户一操作就停
  useEffect(() => {
    if (!auto || hover || n < 2) return
    const id = window.setInterval(() => setFocus(f => (f + 1) % n), 3400)
    return () => window.clearInterval(id)
  }, [auto, hover, n])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') move(-1)
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'Enter' && list[focus]) onPick(list[focus])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [move, list, focus, onPick])

  const cards = useMemo(() => list.map((u, i) => {
    let rel = i - focus
    if (rel > n / 2) rel -= n
    if (rel < -n / 2) rel += n
    const slot = SLOTS[rel]
    if (!slot) return null
    const active = Math.abs(rel) <= 1
    return { u, i, rel, ...slot, active, front: rel === 0, picked: pickedId === u.id }
  }).filter(Boolean) as Array<{
    u: University; i: number; rel: number; x: number; y: number
    rotate: number; scale: number; opacity: number; active: boolean
    front: boolean; picked: boolean
  }>, [list, focus, n, pickedId])

  if (n === 0) {
    return <div className="py-24 text-center text-[15px]" style={{ color: '#6A6A62' }}>没有匹配的大学，换个名字试试。</div>
  }

  return (
    <div className="spiral-stage relative rounded-[3px] overflow-hidden"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {/* 舞台顶部：视频里的极简网站导航 */}
      <div className="relative z-10 flex items-center justify-between px-7 pt-5 text-[10px] font-bold tracking-[.16em]">
        <span style={{ color: '#111' }}>ZHIXIAO <span style={{ color: '#A8A49A' }}>/ CAMPUS INDEX</span></span>
        <span style={{ color: '#8A8A82' }}>DISCOVER · 2026</span>
      </div>

      {/* 螺旋轨迹 */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid meet" style={{ opacity: .2 }}>
        <path d="M 170 420 C 520 455, 760 320, 1040 110" fill="none" stroke="#9A968A" strokeWidth="1" strokeDasharray="3 8" />
        <path d="M 300 100 C 560 80, 810 210, 980 430" fill="none" stroke="#C9C5B8" strokeWidth="1" strokeDasharray="2 9" />
      </svg>

      {/* 卡片 */}
      <div className="relative mx-auto" style={{ height: compact ? 380 : 520, perspective: '1400px' }}>
        {cards.map(c => (
          <motion.button
            key={c.u.id}
            onClick={() => c.front ? onPick(c.u) : (setAuto(false), setFocus(c.i))}
            aria-label={c.front ? `绑定${c.u.name}` : `查看${c.u.name}`}
            className={`absolute text-left overflow-hidden rounded-[2px] ${c.front ? 'is-front' : ''}`}
            style={{
              left: '50%', top: '50%',
              width: compact ? 204 : 246, height: compact ? 108 : 130,
              marginLeft: compact ? -102 : -123, marginTop: compact ? -54 : -65,
              zIndex: 50 - Math.abs(c.rel) * 3 + (c.front ? 5 : 0),
              cursor: 'pointer',
              background: c.active ? '#101A2E' : '#DCDAD2',
              boxShadow: c.front
                ? '0 30px 60px -24px rgba(16,26,46,.65), inset 0 0 0 1px rgba(255,255,255,.12)'
                : c.active
                  ? '0 22px 44px -22px rgba(16,26,46,.5), inset 0 0 0 1px rgba(255,255,255,.08)'
                  : '0 14px 30px -20px rgba(17,17,17,.4)',
            }}
            animate={{ x: c.x * geo, y: c.y * geo, rotate: c.rotate, scale: c.scale, opacity: c.opacity }}
            initial={{ x: c.x * geo - 48, y: c.y * geo + 28, rotate: c.rotate - 6, scale: c.scale * .8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 22, mass: 1.05 }}
            whileHover={{ scale: c.scale * (c.front ? 1.035 : 1.06), opacity: Math.min(1, c.opacity + .22) }}
          >
            {c.front && <span className="card-sheen" />}
            {c.active ? (
              <div className={`relative z-10 flex h-full flex-col justify-between ${c.front ? 'card-float' : ''}`} style={{ padding: compact ? 11 : 16 }}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center rounded-[2px]" style={{ width: compact ? 27 : 34, height: compact ? 27 : 34, background: 'rgba(255,255,255,.09)' }}>
                      <UniversityLogo src={c.u.logo} name={c.u.name} accent={c.u.accent} size={compact ? 22 : 28} dark />
                    </span>
                    <span>
                      <span className="block font-bold tracking-[.18em]" style={{ fontSize: compact ? 6 : 8, color: '#7F92B8' }}>UNIVERSITY</span>
                      <span className="block font-bold" style={{ fontSize: compact ? 7 : 9, color: '#D8E2F5' }}>{c.u.city} · {c.u.tier}</span>
                    </span>
                  </div>
                  <span className="flex items-center justify-center rounded-full border"
                    style={{ width: compact ? 18 : 22, height: compact ? 18 : 22, borderColor: c.picked ? '#1E9E6A' : 'rgba(255,255,255,.28)' }}>
                    {c.picked ? <Check size={compact ? 9 : 12} style={{ color: '#5CE0A8' }} /> : c.front ? <ArrowRight size={compact ? 9 : 11} style={{ color: '#fff' }} /> : null}
                  </span>
                </div>

                <div>
                  <div className="cn-black leading-none" style={{ fontSize: compact ? 17 : 23, color: '#fff' }}>{c.u.name}</div>
                  <div className="mt-1.5 truncate tracking-[.08em]" style={{ fontSize: compact ? 6 : 8, color: '#7F92B8' }}>{c.u.en.toUpperCase()}</div>
                  <div className="flex items-center justify-between gap-2" style={{ marginTop: compact ? 8 : 12 }}>
                    <div className="flex gap-1">
                      {c.u.tags.slice(0, 2).map(t => (
                        <span key={t} className="rounded-[2px] px-1.5 py-0.5 font-bold" style={{ fontSize: compact ? 6 : 8, background: 'rgba(255,255,255,.08)', color: '#B9C6DE' }}>{t}</span>
                      ))}
                    </div>
                    <span className="rounded-[1px] px-2 py-1 font-bold" style={{ fontSize: compact ? 6 : 8, background: '#2E5BE0', color: '#fff' }}>
                      {c.picked ? '已绑定' : '进入论坛 →'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col justify-between" style={{ padding: compact ? 11 : 16, opacity: .7 }}>
                <div className="flex items-center gap-2">
                  <span className="rounded-[2px]" style={{ width: compact ? 24 : 30, height: compact ? 24 : 30, background: 'rgba(17,17,17,.12)' }} />
                  <span className="space-y-1">
                    <span className="block h-1.5 w-14 rounded-full" style={{ background: 'rgba(17,17,17,.16)' }} />
                    <span className="block h-1 w-9 rounded-full" style={{ background: 'rgba(17,17,17,.1)' }} />
                  </span>
                </div>
                <div>
                  <div className="h-2.5 w-24 rounded-full" style={{ background: 'rgba(17,17,17,.16)' }} />
                  <div className="mt-2 h-1.5 w-32 rounded-full" style={{ background: 'rgba(17,17,17,.1)' }} />
                  <div className="mt-3 h-5 w-20 rounded-[2px]" style={{ background: 'rgba(17,17,17,.08)' }} />
                </div>
              </div>
            )}
          </motion.button>
        ))}
      </div>

      {/* 控制条 */}
      <div className="relative z-20 -mt-3 flex items-center justify-center gap-4">
        <button onClick={() => move(-1)} aria-label="上一所"
          className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors"
          style={{ borderColor: '#CFCBC0', color: '#111' }}>
          <ChevronLeft size={19} />
        </button>
        <span className="tnum text-[12px] font-bold" style={{ color: '#111' }}>
          {String(focus + 1).padStart(2, '0')} <span style={{ color: '#A8A49A' }}>/ {String(n).padStart(2, '0')}</span>
        </span>
        <button onClick={() => move(1)} aria-label="下一所"
          className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors"
          style={{ borderColor: '#CFCBC0', color: '#111' }}>
          <ChevronRight size={19} />
        </button>
        <button onClick={() => setAuto(v => !v)} aria-label={auto ? '暂停自动旋转' : '开始自动旋转'}
          className="w-9 h-9 rounded-full border flex items-center justify-center ml-1"
          style={{ borderColor: '#CFCBC0', color: '#111' }}>
          {auto ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>
      <p className="relative z-20 mt-3 text-center text-[10px]" style={{ color: '#9A968A' }}>
        点击两侧卡片或按 ← → 转动螺旋 · 按 Enter 绑定中央院校
      </p>
    </div>
  )
}
