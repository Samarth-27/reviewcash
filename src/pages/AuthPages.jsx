import { useState } from 'react'
import { useApp } from '../hooks/useApp'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import Footer from '../components/layout/Footer'
import { Banner } from '../components/ui/index'
import { api } from '../services/api'

/* ── LoginPage ─────────────────────────────────────────────────── */
export function LoginPage({ navigate }) {
  const { state, dispatch, notify } = useApp()
  const [form, setForm]   = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit =  async () => {
    if (!form.email || !form.password) return setError('Please enter your email and password.')
    setLoading(true); setError('')
    const result = await api.login({ email: form.email, password: form.password })
if (result.error) {
  setError(result.error)
  setLoading(false)
  return
}
localStorage.setItem('rc_token', result.token)
dispatch({ type: 'LOGIN', payload: result.user })
notify('Welcome back, ' + result.user.name.split(' ')[0] + '!')
navigate(result.user.role === 'admin' ? 'admin' : 'dashboard')
setLoading(false)
  }

  const handleKeyDown = (e) => e.key === 'Enter' && handleSubmit()

  return (
    <>
      <div style={{ minHeight: '78vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div className="anim-fade-up" style={{ width: '100%', maxWidth: 440 }}>
          <Card padding={40}>
            {/* Logo */}
            <div style={{ textAlign: 'center', marginBottom: 30 }}>
              <div style={{
                width: 52, height: 52, background: '#f4880a', borderRadius: 12,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Playfair Display, serif', fontWeight: 800, color: '#fff', fontSize: 24, margin: '0 auto 14px',
              }}>
                R
              </div>
              <h2 style={{ fontSize: 26 }}>Welcome Back</h2>
              <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>Sign in to your ReviewCash account</p>
            </div>

            <Banner type="info">
              <strong>Demo Accounts:</strong><br />
              👑 Admin: admin@reviewcash.in / admin123<br />
              👤 User: rahul@example.com / test123
            </Banner>

            {error && (
              <div style={{ background: '#fff1f0', border: '1px solid #ffa39e', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#cf1322', marginBottom: 14 }}>
                ⚠️ {error}
              </div>
            )}

            <Field
              label="Email Address"
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="you@example.com"
              onKeyDown={handleKeyDown}
            />
            <Field
              label="Password"
              type="password"
              value={form.password}
              onChange={set('password')}
              placeholder="••••••••"
              onKeyDown={handleKeyDown}
            />

            <Button fullWidth size="lg" onClick={handleSubmit} disabled={loading} style={{ marginTop: 4 }}>
              {loading ? <><span className="anim-spin">⟳</span> Signing in…</> : 'Sign In'}
            </Button>

            <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#64748b' }}>
              No account?{' '}
              <button
                onClick={() => navigate('register')}
                style={{ background: 'none', border: 'none', color: '#f4880a', fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}
              >
                Sign Up Free
              </button>
            </p>
          </Card>
        </div>
      </div>
      <Footer navigate={navigate} />
    </>
  )
}

/* ── RegisterPage ──────────────────────────────────────────────── */
export function RegisterPage({ navigate }) {
  const { dispatch, notify } = useApp()
  const [form, setForm]     = useState({ name: '', email: '', password: '', confirm: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim())                              e.name    = 'Full name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email address'
    if (form.password.length < 6)                       e.password = 'Minimum 6 characters'
    if (form.password !== form.confirm)                 e.confirm  = 'Passwords do not match'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length) return setErrors(e)
    setLoading(true)
    const result = await api.register({ name: form.name, email: form.email, password: form.password, phone: form.phone })
if (result.error) {
  setErrors({ email: result.error })
  setLoading(false)
  return
}
localStorage.setItem('rc_token', result.token)
dispatch({ type: 'LOGIN', payload: result.user })
notify('🎉 Account created! Welcome to ReviewCash.')
navigate('dashboard')
setLoading(false)
  }

  return (
    <>
      <div style={{ minHeight: '78vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div className="anim-fade-up" style={{ width: '100%', maxWidth: 480 }}>
          <Card padding={40}>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <h2 style={{ fontSize: 26 }}>Create Your Account</h2>
              <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>Start earning cashback today — completely free</p>
            </div>

            <Field label="Full Name *"       value={form.name}     onChange={set('name')}     placeholder="e.g. Rahul Sharma"         error={errors.name} />
            <Field label="Email Address *"   type="email" value={form.email}    onChange={set('email')}    placeholder="you@example.com"           error={errors.email} />
            <Field label="Phone Number"      value={form.phone}    onChange={set('phone')}    placeholder="+91 98765 43210"            hint="Optional — used for cashback updates" />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="Password *"         type="password" value={form.password} onChange={set('password')} placeholder="Min 6 characters" error={errors.password} />
              <Field label="Confirm Password *" type="password" value={form.confirm}  onChange={set('confirm')}  placeholder="Repeat password"   error={errors.confirm} />
            </div>

            <Button fullWidth size="lg" onClick={handleSubmit} disabled={loading} style={{ marginTop: 4 }}>
              {loading ? <><span className="anim-spin">⟳</span> Creating account…</> : 'Create Account'}
            </Button>

            <p style={{ textAlign: 'center', marginTop: 18, fontSize: 14, color: '#64748b' }}>
              Already registered?{' '}
              <button
                onClick={() => navigate('login')}
                style={{ background: 'none', border: 'none', color: '#f4880a', fontWeight: 600, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}
              >
                Sign In
              </button>
            </p>
          </Card>
        </div>
      </div>
      <Footer navigate={navigate} />
    </>
  )
}
