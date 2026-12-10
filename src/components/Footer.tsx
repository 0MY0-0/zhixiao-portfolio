import { Brand } from './ui'

export default function Footer({ dark = false }: { dark?: boolean }) {
  return (
    <footer className={dark ? 'border-t border-[#2E2E2E]' : 'border-t border-line'} style={{ background: dark ? '#0B0B0B' : '#EBE7DC' }}>
      <div className="container-x py-12 flex flex-col md:flex-row justify-between gap-8">
        <div>
          <Brand dark={dark} />
          <p className="mt-3 text-[13px] max-w-[320px] leading-relaxed" style={{ color: dark ? '#7A7A72' : '#77776F' }}>
            快速查大学，直连学长学姐。为高中生节省每一分钟，让信息不再成为壁垒。
          </p>
        </div>
        <div className="flex gap-14 text-[13px]">
          <div className="flex flex-col gap-2.5">
            <span className="font-bold mb-1" style={{ color: dark ? '#fff' : '#111' }}>产品</span>
            <span style={{ color: dark ? '#7A7A72' : '#77776F' }}>查院校</span>
            <span style={{ color: dark ? '#7A7A72' : '#77776F' }}>分数线对比</span>
            <span style={{ color: dark ? '#7A7A72' : '#77776F' }}>交流论坛</span>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="font-bold mb-1" style={{ color: dark ? '#fff' : '#111' }}>关于</span>
            <span style={{ color: dark ? '#7A7A72' : '#77776F' }}>数据来源</span>
            <span style={{ color: dark ? '#7A7A72' : '#77776F' }}>使用条款</span>
            <span style={{ color: dark ? '#7A7A72' : '#77776F' }}>联系我们</span>
          </div>
        </div>
      </div>
      <div className="container-x py-5 border-t text-[12px] flex justify-between"
        style={{ borderColor: dark ? '#1E1E1E' : '#DAD6CB', color: dark ? '#6A6A62' : '#9A9A90' }}>
        <span>© 2027 知校 · Zhixiao</span>
        <span>Made for students, by students.</span>
      </div>
    </footer>
  )
}
