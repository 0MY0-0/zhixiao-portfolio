import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowUpRight, RotateCcw } from 'lucide-react'
import { Brand } from '../components/ui'
import { useStore } from '../store'

export default function IdentityPage() {
  const root = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const { setRole } = useStore()

  const play = () => {
    const ctx = gsap.context(() => {
      gsap.set('.title-sheen', { xPercent: -120 })
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      // 阶段 0 — 镜头缓慢推近（视频开场的呼吸感）
      tl.fromTo('.sel-camera',
        { scale: 1.035, transformOrigin: '50% 40%' },
        { scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
      // 阶段 1 — 顶部小元素淡入（细线 + 小标记）
        .fromTo('.sel-kicker', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7 }, .1)
        .fromTo('.sel-rule', { scaleX: 0 }, { scaleX: 1, duration: .8, transformOrigin: 'left center' }, '-=.4')
        .fromTo('.sel-topnote', { opacity: 0 }, { opacity: 1, duration: .7 }, '-=.5')
      // 阶段 2 — 超粗标题镜像翻转（逐行、更慢更稳，带回弹余韵）
        .fromTo('.sel-word',
          { rotateX: -96, opacity: 0, transformOrigin: '50% 100%' },
          { rotateX: 0, opacity: 1, duration: 1.15, stagger: .18, ease: 'expo.out' }, '-=.2')
      // 光泽从左扫过标题（镜面反光）
        .to('.title-sheen', { xPercent: 120, duration: 1.15, ease: 'power1.inOut' }, '-=.85')
      // 阶段 3 — 副标题淡入
        .fromTo('.sel-sub', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .7 }, '-=.55')
      // 阶段 4 — 卡片沿阶梯路径立体浮现（带 rotationX 的层次感）
        .fromTo('.sel-card',
          { opacity: 0, y: 78, rotateX: 14, x: (i: number) => i === 0 ? -38 : 38, rotate: (i: number) => i === 0 ? -4 : 4, transformOrigin: '50% 100%' },
          { opacity: 1, y: 0, rotateX: 0, x: 0, rotate: 0, duration: 1.15, stagger: .22, ease: 'expo.out' }, '-=.35')
        .fromTo('.sel-foot', { opacity: 0 }, { opacity: 1, duration: .6 }, '-=.5')
    }, root)
    return () => ctx.revert()
  }

  useEffect(() => { play() }, [])

  const choose = (r: 'high' | 'college') => {
    setRole(r)
    const cards = root.current?.querySelectorAll('.sel-card')
    const words = root.current?.querySelectorAll('.sel-word')
    if (cards) gsap.to(cards, { opacity: 0, y: 40, duration: .35, stagger: .06, ease: 'power2.in' })
    if (words) gsap.to(words, { opacity: 0, y: -40, duration: .35, ease: 'power2.in' })
    setTimeout(() => navigate(r === 'high' ? '/high' : '/pick'), 380)
  }

  return (
    <div ref={root} className="noise min-h-screen overflow-hidden" style={{ background: '#F4F1E8', perspective: '1000px' }}>
      {/* 顶部品牌栏 */}
      <div className="container-x flex items-center justify-between pt-8">
        <Brand />
        <span className="sel-topnote text-[13px]" style={{ color: '#77776F' }}>一个面向高中生与大学生的大学信息社区</span>
      </div>

      <div className="sel-camera container-x" style={{ paddingTop: 'clamp(48px,8vh,96px)', paddingBottom: 60 }}>
        {/* 开场标记 */}
        <div className="sel-kicker flex items-center gap-4">
          <span className="text-[12px] font-bold tracking-[.16em] uppercase" style={{ color: '#FF4A2B' }}>01 — 选择你的身份</span>
          <span className="sel-rule block h-px w-24" style={{ background: '#111' }} />
        </div>

        {/* 超粗标题 + 镜像倒影 */}
        <div style={{ paddingBottom: 90 }}>
          <div className="flex flex-col" style={{ transformStyle: 'preserve-3d' }}>
            <div className="relative w-fit">
              <div className="mirror-wrap sel-word display leading-[.86]" style={{ fontSize: 'clamp(64px,13vw,168px)' }}>
                CHOOSE
                <div className="mirror-reflection display leading-[.86]" style={{ fontSize: 'inherit' }}>CHOOSE</div>
              </div>
              <span className="title-sheen" />
            </div>
            <div className="relative w-fit">
              <div className="mirror-wrap sel-word display leading-[.86]" style={{ fontSize: 'clamp(64px,13vw,168px)', color: '#FF4A2B' }}>
                YOUR SIDE
                <div className="mirror-reflection display leading-[.86]" style={{ fontSize: 'inherit', color: '#FF4A2B' }}>YOUR SIDE</div>
              </div>
              <span className="title-sheen" />
            </div>
          </div>
        </div>

        <p className="sel-sub max-w-xl text-[16px] leading-relaxed" style={{ color: '#55554F' }}>
          先告诉我们你是谁，接下来的一切都为你好好安排。
        </p>

        {/* 两张身份卡 — 阶梯错落 */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-8" style={{ perspective: '1200px' }}>
          {/* 高中生 */}
          <button onClick={() => choose('high')} className="sel-card card-dark edge-glow group relative text-left p-8 md:p-10 rounded-[3px] min-h-[260px] flex flex-col justify-between"
            style={{ transform: 'translateY(0)' }}>
            <div className="relative z-10 flex items-start justify-between">
              <span className="text-[12px] font-bold tracking-widest" style={{ color: '#FF4A2B' }}>PATH 01</span>
              <span className="w-9 h-9 flex items-center justify-center rounded-full border border-white/20 transition-all group-hover:bg-white group-hover:text-ink">
                <ArrowUpRight size={18} />
              </span>
            </div>
            <div className="relative z-10 mt-10">
              <div className="mb-3 w-11 h-11 flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <path d="M22 6L3 15l19 9 19-9-19-9z" fill="#FF4A2B" />
                  <path d="M9 19v9c0 2.4 5.8 4.4 13 4.4s13-2 13-4.4v-9" stroke="#fff" strokeWidth="1.8" />
                  <path d="M39 16v9" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="cn-black text-[34px] leading-tight">我是高中生</h3>
              <p className="mt-2 text-[14px] text-[#A8A8A0]">高考倒计时 · 查院校 · 分数线对比 · 找到同校的他们</p>
            </div>
          </button>

          {/* 大学生 */}
          <button onClick={() => choose('college')} className="sel-card card-paper group relative text-left p-8 md:p-10 rounded-[3px] min-h-[260px] flex flex-col justify-between md:mt-12"
            style={{ transform: 'translateY(0)' }}>
            <div className="relative z-10 flex items-start justify-between">
              <span className="text-[12px] font-bold tracking-widest" style={{ color: '#111' }}>PATH 02</span>
              <span className="w-9 h-9 flex items-center justify-center rounded-full border border-ink/20 transition-all group-hover:bg-ink group-hover:text-white">
                <ArrowUpRight size={18} />
              </span>
            </div>
            <div className="relative z-10 mt-10">
              <div className="mb-3 w-11 h-11 flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <rect x="6" y="17" width="32" height="21" rx="1" stroke="#111" strokeWidth="1.8" />
                  <path d="M22 4L3 13l19 8 19-8-19-9z" stroke="#111" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M16 28h12" stroke="#FF4A2B" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="cn-black text-[34px] leading-tight">我是大学生</h3>
              <p className="mt-2 text-[14px]" style={{ color: '#77776F' }}>绑定母校 · 本校论坛 · 自由论坛 · 和同校聊，也和跨校聊</p>
            </div>
          </button>
        </div>

        <div className="sel-foot mt-14 flex items-center justify-between border-t border-line pt-5">
          <span className="text-[12px]" style={{ color: '#9A9A90' }}>知校 · 快速查大学，直连学长学姐　/　选择后将进入你的专属路径</span>
          <button onClick={play} className="inline-flex items-center gap-1.5 text-[12px] font-semibold hover:underline" style={{ color: '#77776F' }}>
            <RotateCcw size={13} /> 重播动画
          </button>
        </div>
      </div>
    </div>
  )
}
