import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function BrandMark({ size = 24, dark = false }: { size?: number; dark?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 2L2 7l10 5 10-5-10-5z" fill={dark ? '#fff' : '#111'} />
      <path d="M6 10v5c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6v-5" stroke={dark ? '#fff' : '#111'} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 8v5" stroke="#FF4A2B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Brand({ dark = false, to = '/' }: { dark?: boolean; to?: string }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5 no-underline" style={{ color: dark ? '#fff' : '#111' }}>
      <BrandMark size={24} dark={dark} />
      <span className="cn-black" style={{ fontSize: 19 }}>知校</span>
    </Link>
  )
}

export function SectionHeading({ overline, title, sub, dark = false }: { overline?: string; title: string; sub?: string; dark?: boolean }) {
  return (
    <div className="mb-8">
      {overline && <div className="mb-3 text-[12px] font-bold tracking-[.14em] uppercase" style={{ color: '#FF4A2B' }}>{overline}</div>}
      <h2 className="cn-black leading-tight" style={{ fontSize: 'clamp(24px,3vw,34px)', color: dark ? '#fff' : '#111' }}>{title}</h2>
      {sub && <p className="mt-2 text-[14px]" style={{ color: dark ? '#9A9A92' : '#77776F' }}>{sub}</p>}
    </div>
  )
}

export function Avatar({ label, color = '#FF4A2B', size = 32 }: { label: string; color?: string; size?: number }) {
  return (
    <div className="flex shrink-0 items-center justify-center rounded-full font-bold text-white"
      style={{ width: size, height: size, background: color, fontSize: size * 0.42 }}>
      {label.slice(0, 1)}
    </div>
  )
}

export function SchoolTag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold"
      style={{ background: dark ? '#1C1C1C' : '#111', color: '#fff' }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#FF4A2B' }} />
      {children}
    </span>
  )
}

// 抽象校徽（用学校首字 + 圆环，风格统一，非真实校徽）
export function Crest({ name, accent = '#FF4A2B', dark = true, size = 54 }: { name: string; accent?: string; dark?: boolean; size?: number }) {
  const ring = dark ? '#555' : '#111'
  const text = dark ? '#fff' : '#111'
  return (
    <svg width={size} height={size} viewBox="0 0 54 54" fill="none" aria-hidden>
      <circle cx="27" cy="27" r="24" stroke={ring} strokeWidth="1.4" />
      <circle cx="27" cy="27" r="20" stroke={accent} strokeWidth="1" strokeDasharray="2 3" opacity=".8" />
      <text x="27" y="33" textAnchor="middle" fontSize="20" fontWeight="800" fill={text} fontFamily="Noto Sans SC, sans-serif">{name.slice(0, 1)}</text>
    </svg>
  )
}

// 真实校徽：学校官网素材，深色卡片上统一反白；失败时回退到抽象校徽
export function UniversityLogo({ src, name, accent = '#FF4A2B', dark = true, size = 42 }: {
  src?: string; name: string; accent?: string; dark?: boolean; size?: number
}) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <Crest name={name} accent={accent} dark={dark} size={size} />
  return (
    <img src={`/logos/${src}`} alt={`${name}校徽`} width={size} height={size}
      onError={() => setFailed(true)}
      style={{ width: size, height: size, objectFit: 'contain', filter: dark ? 'brightness(0) invert(1)' : 'none', opacity: dark ? .92 : 1 }} />
  )
}

export function Stat({ value, label, dark = false }: { value: string; label: string; dark?: boolean }) {
  return (
    <div>
      <div className="display tnum" style={{ fontSize: 'clamp(28px,4vw,44px)', color: dark ? '#fff' : '#111' }}>{value}</div>
      <div className="mt-1 text-[12px]" style={{ color: dark ? '#8A8A82' : '#77776F' }}>{label}</div>
    </div>
  )
}
