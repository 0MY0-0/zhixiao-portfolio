import { useState } from 'react'
import { X, ArrowRight, Loader2, CheckCircle2, Smartphone, ShieldCheck } from 'lucide-react'
import { cloud } from '../cloud'

// 手机号验证码登录（OTP-only，无密码）。发码与验码绑定同一次 challenge。
type Pending = { phone: string; verificationId: string; isExistingUser: boolean }

export default function LoginModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [pending, setPending] = useState<Pending | null>(null)
  const [error, setError] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [busy, setBusy] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const onPhoneChange = (v: string) => {
    setPhone(v)
    setPhoneError('')
    setError('')
  }

  const sendCode = async () => {
    if (!/^1\d{10}$/.test(phone)) {
      setPhoneError('请输入正确的 11 位手机号')
      return
    }
    setPhoneError('')
    setError('')
    setBusy(true)
    const sent = await cloud.auth.sendOtp({ phone })
    setBusy(false)
    if (sent.error) {
      setError(sent.error.message || '验证码发送失败，请稍后重试')
      return
    }
    setPending({
      phone,
      verificationId: sent.data!.verificationId,
      isExistingUser: sent.data!.isExistingUser,
    })
    setCountdown(60)
    const timer = window.setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { window.clearInterval(timer); return 0 }
        return c - 1
      })
    }, 1000)
  }

  const submit = async () => {
    if (!pending) { setError('请先获取验证码'); return }
    if (pending.phone !== phone) { setError('手机号已变更，请重新获取验证码'); return }
    if (!code.trim()) { setError('请输入验证码'); return }
    setError('')
    setBusy(true)
    const done = await cloud.auth.verifyOtp({
      phone: pending.phone,
      verificationId: pending.verificationId,
      isExistingUser: pending.isExistingUser,
      token: code.trim(),
    })
    setBusy(false)
    if (done.error) {
      setError(done.error.message || '验证码错误，请重试')
      return
    }
    setPending(null)
    onSuccess()
  }

  return (
    <div className="overlay" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="w-full max-w-md rounded-[28px] overflow-hidden animate-rise" style={{ background: '#fff', boxShadow: '0 40px 100px -40px rgba(0,0,0,.5)' }}>
        {/* 顶部 */}
        <div className="relative px-8 pt-8 pb-6" style={{ background: 'var(--surface)' }}>
          <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5" aria-label="关闭">
            <X size={19} style={{ color: 'var(--ink-2)' }} />
          </button>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'var(--ink)' }}>
            <Smartphone size={22} color="#fff" />
          </div>
          <h2 className="font-bold text-[26px] tracking-tight" style={{ color: 'var(--ink)' }}>登录知校</h2>
          <p className="mt-1.5 text-[13px]" style={{ color: 'var(--ink-2)' }}>登录后你的帖子、点赞与学校标记会跨设备同步保存。</p>
        </div>

        {/* 表单 */}
        <div className="px-8 py-7">
          <label className="block text-[12px] font-semibold mb-2" style={{ color: 'var(--ink-2)' }}>手机号</label>
          <div className={`field flex items-center gap-2 ${phoneError ? '!border-red-400' : ''}`}>
            <span className="text-[14px] font-semibold" style={{ color: 'var(--ink-2)' }}>+86</span>
            <input
              value={phone}
              onChange={e => onPhoneChange(e.target.value.replace(/\D/g, '').slice(0, 11))}
              placeholder="请输入 11 位手机号"
              inputMode="numeric"
              className="bg-transparent outline-none flex-1 text-[15px]"
              style={{ color: 'var(--ink)' }}
              disabled={!!pending && !busy}
            />
          </div>
          {phoneError && <p className="mt-1.5 text-[12px] text-red-500">{phoneError}</p>}

          {pending && (
            <>
              <label className="block text-[12px] font-semibold mt-5 mb-2" style={{ color: 'var(--ink-2)' }}>验证码</label>
              <div className="flex gap-2">
                <input
                  value={code}
                  onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6 位验证码"
                  inputMode="numeric"
                  className="field !mt-0 flex-1"
                  style={{ color: 'var(--ink)' }}
                />
                <button
                  type="button"
                  onClick={sendCode}
                  disabled={countdown > 0 || busy}
                  className="btn btn-ghost shrink-0 !px-4 disabled:opacity-50"
                >
                  {countdown > 0 ? `${countdown}s` : '重发'}
                </button>
              </div>
              <p className="mt-2 text-[12px] flex items-center gap-1" style={{ color: 'var(--ink-3)' }}>
                <CheckCircle2 size={13} /> 验证码已发送至 {pending.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}
              </p>
            </>
          )}

          {error && <p className="mt-4 text-[13px] text-red-500">{error}</p>}

          <button
            onClick={pending ? submit : sendCode}
            disabled={busy}
            className="btn btn-accent w-full mt-6 !py-3.5"
          >
            {busy ? <Loader2 size={18} className="animate-spin" /> : (
              <>{pending ? '登录 / 注册' : '获取验证码'} <ArrowRight size={17} /></>
            )}
          </button>

          <div className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed" style={{ color: 'var(--ink-3)' }}>
            <ShieldCheck size={15} className="shrink-0 mt-0.5" />
            <span>验证码登录无需密码。新手机号将自动注册账号；我们不会向任何人展示你的手机号。</span>
          </div>
        </div>
      </div>
    </div>
  )
}
