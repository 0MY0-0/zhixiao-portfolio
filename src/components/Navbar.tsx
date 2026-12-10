import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogIn, LogOut, ChevronDown } from 'lucide-react'
import { Brand, BrandMark } from './ui'
import { useStore } from '../store'
import { useAuthUI } from '../AuthUI'

type NavItem = { label: string; to: string }

export default function Navbar({ theme = 'light', items, active }: { theme?: 'light' | 'dark'; items: NavItem[]; active?: string }) {
  const { role, boundSchool, reset } = useStore()
  const { user, openLogin, signOut } = useAuthUI()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [accountMenu, setAccountMenu] = useState(false)
  const dark = theme === 'dark'

  const accountLabel = role === 'college' && boundSchool ? `我 · ${boundSchool}` : role === 'high' ? '高中生' : '我的账号'
  const displayName = user?.name || (user?.phone ? user.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') : accountLabel)

  const goReset = () => { reset(); navigate('/'); setMenuOpen(false); setAccountMenu(false) }
  const doSignOut = async () => { await signOut(); setAccountMenu(false); navigate('/') }

  return (
    <nav className={`relative z-30 ${dark ? 'border-b border-white/10' : 'border-b border-line'}`}
      style={{ background: dark ? '#1D1D1F' : 'rgba(250,250,250,.82)', backdropFilter: 'saturate(180%) blur(20px)', WebkitBackdropFilter: 'saturate(180%) blur(20px)' }}>
      <div className="container-x flex items-center justify-between" style={{ height: 68 }}>
        <div className="flex items-center gap-10">
          <Brand dark={dark} to={role === 'high' ? '/high' : role === 'college' ? '/forum' : '/'} />
          <div className="hidden md:flex items-center gap-8">
            {items.map((it, idx) => (
              <NavLink key={`${it.to}-${idx}`} to={it.to}
                className={({ isActive }) => `no-underline transition-colors text-[14px] ${isActive || active === it.to ? 'font-semibold' : 'hover:opacity-70'}`}
                style={({ isActive }) => ({ color: (isActive || active === it.to) ? (dark ? '#fff' : 'var(--ink)') : (dark ? '#98989D' : 'var(--ink-2)') })}>
                {it.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <div className="relative">
              <button onClick={() => setAccountMenu(v => !v)} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-transform hover:scale-[1.02]"
                style={{ background: dark ? 'rgba(255,255,255,.1)' : 'var(--ink)', color: dark ? '#fff' : '#fff' }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#30D158' }} />
                {displayName}
                <ChevronDown size={14} />
              </button>
              {accountMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl overflow-hidden animate-rise"
                  style={{ background: '#fff', boxShadow: '0 20px 50px -20px rgba(0,0,0,.35)', border: '1px solid var(--line)' }}>
                  <div className="px-5 py-4 border-b" style={{ borderColor: 'var(--line)' }}>
                    <div className="text-[14px] font-semibold" style={{ color: 'var(--ink)' }}>{displayName}</div>
                    <div className="text-[12px] mt-0.5" style={{ color: 'var(--ink-3)' }}>
                      {role === 'college' && boundSchool ? `已绑定 ${boundSchool}` : role === 'high' ? '高中生账号' : '知校用户'}
                    </div>
                  </div>
                  <button onClick={() => { navigate('/forum'); setAccountMenu(false) }} className="w-full text-left px-5 py-3 text-[13px] hover:bg-black/[.03]" style={{ color: 'var(--ink)' }}>
                    我的论坛
                  </button>
                  <button onClick={goReset} className="w-full text-left px-5 py-3 text-[13px] hover:bg-black/[.03]" style={{ color: 'var(--ink)' }}>
                    切换身份
                  </button>
                  <button onClick={doSignOut} className="w-full text-left px-5 py-3 text-[13px] flex items-center gap-2 hover:bg-black/[.03]" style={{ color: '#FF3B30' }}>
                    <LogOut size={15} /> 退出登录
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={openLogin} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-transform hover:scale-[1.03]"
              style={{ background: dark ? '#fff' : 'var(--ink)', color: dark ? 'var(--ink)' : '#fff' }}>
              <LogIn size={15} /> 登录 / 注册
            </button>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setMenuOpen(v => !v)} aria-label="菜单">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke={dark ? '#fff' : 'var(--ink)'} strokeWidth="2">
            {menuOpen ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t px-6 py-4 flex flex-col gap-3"
          style={{ background: dark ? '#1D1D1F' : '#FAFAFA', borderColor: dark ? 'rgba(255,255,255,.1)' : 'var(--line)' }}>
          {items.map((it, idx) => (
            <Link key={`${it.to}-${idx}`} to={it.to} onClick={() => setMenuOpen(false)}
              className="no-underline py-1.5 text-[15px] font-semibold" style={{ color: dark ? '#fff' : 'var(--ink)' }}>{it.label}</Link>
          ))}
          {user ? (
            <>
              <div className="text-[13px] mt-1" style={{ color: 'var(--ink-2)' }}>{displayName}</div>
              <button onClick={goReset} className="mt-1 inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-[13px] font-semibold"
                style={{ background: 'var(--ink)', color: '#fff' }}>
                <BrandMark size={14} dark /> 切换身份
              </button>
              <button onClick={doSignOut} className="self-start text-[13px] flex items-center gap-2" style={{ color: '#FF3B30' }}>
                <LogOut size={15} /> 退出登录
              </button>
            </>
          ) : (
            <button onClick={() => { openLogin(); setMenuOpen(false) }} className="mt-1 inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-[13px] font-semibold"
              style={{ background: 'var(--ink)', color: '#fff' }}>
              <LogIn size={15} /> 登录 / 注册
            </button>
          )}
        </div>
      )}
    </nav>
  )
}
