import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Brand, BrandMark } from './ui'
import { useStore } from '../store'

type NavItem = { label: string; to: string }

export default function Navbar({ theme = 'light', items, active }: { theme?: 'light' | 'dark'; items: NavItem[]; active?: string }) {
  const { role, boundSchool, reset } = useStore()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const dark = theme === 'dark'
  const accountLabel = role === 'college' && boundSchool ? `@我 · ${boundSchool}` : role === 'high' ? '高中生账号' : '访客'

  const goReset = () => { reset(); navigate('/'); setMenuOpen(false) }

  return (
    <nav className={`relative z-30 ${dark ? 'border-b border-[#2E2E2E]' : 'border-b border-line'}`}
      style={{ background: dark ? '#111111' : '#F4F1E8' }}>
      <div className="container-x flex items-center justify-between" style={{ height: 72 }}>
        <div className="flex items-center gap-10">
          <Brand dark={dark} to={role === 'high' ? '/high' : role === 'college' ? '/forum' : '/'} />
          <div className="hidden md:flex items-center gap-7">
            {items.map((it, idx) => (
              <NavLink key={`${it.to}-${idx}`} to={it.to}
                className={({ isActive }) => `text-[14px] no-underline transition-colors ${isActive || active === it.to ? 'font-bold' : 'font-normal hover:opacity-100'}`}
                style={({ isActive }) => ({ color: (isActive || active === it.to) ? (dark ? '#fff' : '#111') : (dark ? '#9A9A92' : '#77776F') })}>
                {it.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button onClick={goReset} className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-semibold"
            style={{ background: dark ? '#1C1C1C' : '#111', color: '#fff' }} title="点击切换身份">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#FF4A2B' }} />
            {accountLabel}
          </button>
        </div>

        <button className="md:hidden p-2" onClick={() => setMenuOpen(v => !v)} aria-label="菜单">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={dark ? '#fff' : '#111'} strokeWidth="2">
            {menuOpen ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t px-6 py-4 flex flex-col gap-3"
          style={{ background: dark ? '#111' : '#F4F1E8', borderColor: dark ? '#2E2E2E' : '#E6E2D8' }}>
          {items.map((it, idx) => (
            <Link key={`${it.to}-${idx}`} to={it.to} onClick={() => setMenuOpen(false)}
              className="no-underline py-1.5 text-[15px] font-semibold" style={{ color: dark ? '#fff' : '#111' }}>{it.label}</Link>
          ))}
          <button onClick={goReset} className="mt-2 inline-flex items-center gap-2 self-start rounded-full px-3.5 py-2 text-[12px] font-semibold"
            style={{ background: dark ? '#1C1C1C' : '#111', color: '#fff' }}>
            <BrandMark size={14} dark /> 切换身份
          </button>
        </div>
      )}
    </nav>
  )
}
