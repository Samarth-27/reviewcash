import { useApp } from '../../hooks/useApp'

const COLORS = {
  success: ['#f6ffed', '#b7eb8f', '#389e0d'],
  error:   ['#fff1f0', '#ffa39e', '#cf1322'],
  info:    ['#e6f7ff', '#91d5ff', '#0958d9'],
  warn:    ['#fff7e6', '#ffd591', '#d46b08'],
}

export default function Toast() {
  const { state, dispatch } = useApp()
  const { toast } = state
  if (!toast) return null

  const [bg, border, color] = COLORS[toast.type] || COLORS.info

  return (
    <div
      className="anim-slide-in"
      style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 1000,
        background: bg, border: `1.5px solid ${border}`, color,
        borderRadius: 10, padding: '14px 20px', maxWidth: 380,
        boxShadow: '0 8px 32px rgba(0,0,0,.15)',
        fontSize: 14, fontWeight: 500,
        display: 'flex', alignItems: 'center', gap: 10,
      }}
    >
      <span style={{ flex: 1 }}>{toast.message}</span>
      <button
        onClick={() => dispatch({ type: 'CLEAR_TOAST' })}
        style={{ background: 'none', border: 'none', color, cursor: 'pointer', fontSize: 18, opacity: .7, lineHeight: 1 }}
      >
        ×
      </button>
    </div>
  )
}
