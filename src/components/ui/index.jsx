import { useState } from 'react'
import { uid } from '../../utils/helpers'

/* ── StatCard ──────────────────────────────────────────────────── */
export function StatCard({ label, value, icon, accent = '#f4880a' }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0',
      boxShadow: '0 1px 4px rgba(0,0,0,.07)', padding: 20,
      display: 'flex', alignItems: 'center', gap: 16,
    }}>
      <div style={{
        width: 50, height: 50, borderRadius: 12,
        background: accent + '22', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: 24, flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 26, fontWeight: 700, fontFamily: 'Playfair Display, serif', lineHeight: 1.2 }}>{value}</div>
        <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>{label}</div>
      </div>
    </div>
  )
}

/* ── EmptyState ────────────────────────────────────────────────── */
export function EmptyState({ icon, title, description, action }) {
  return (
    <div style={{ textAlign: 'center', padding: '56px 20px', color: '#64748b' }}>
      <div style={{ fontSize: 52, marginBottom: 14 }}>{icon}</div>
      <h3 style={{ fontSize: 18, color: '#0d1b2a', marginBottom: 8, fontFamily: 'Playfair Display, serif' }}>{title}</h3>
      <p style={{ fontSize: 14, marginBottom: action ? 20 : 0 }}>{description}</p>
      {action}
    </div>
  )
}

/* ── UploadBox ─────────────────────────────────────────────────── */
export function UploadBox({ label, hint }) {
  const [file, setFile] = useState(null)
  const inputId = `upload_${uid()}`

  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label style={{ display: 'block', marginBottom: 5, fontWeight: 500, fontSize: 14 }}>{label}</label>
      )}
      <label
        htmlFor={inputId}
        style={{
          display: 'block', cursor: 'pointer',
          border: `2px dashed ${file ? '#10b981' : '#e2e8f0'}`,
          borderRadius: 10, padding: '20px', textAlign: 'center',
          background: file ? '#f0fff4' : '#fafafa', transition: 'all .2s',
        }}
      >
        <input
          id={inputId}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={(e) => setFile(e.target.files[0])}
        />
        {file ? (
          <div>
            <div style={{ fontSize: 28, marginBottom: 6 }}>✅</div>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#10b981' }}>{file.name}</p>
            <p style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{(file.size / 1024).toFixed(0)} KB · Click to change</p>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 32, marginBottom: 6 }}>📸</div>
            <p style={{ fontSize: 13, color: '#64748b' }}>Click to upload screenshot</p>
            <p style={{ fontSize: 11, color: '#cbd5e1', marginTop: 2 }}>{hint || 'PNG, JPG up to 5 MB'}</p>
          </div>
        )}
      </label>
    </div>
  )
}

/* ── TabBar ────────────────────────────────────────────────────── */
export function TabBar({ tabs, active, onChange }) {
  return (
    <div style={{
      display: 'flex', borderBottom: '2px solid #e2e8f0',
      marginBottom: 28, overflowX: 'auto', flexShrink: 0,
    }}>
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            padding: '10px 18px', background: 'none', border: 'none',
            borderBottom: `3px solid ${active === t.id ? '#f4880a' : 'transparent'}`,
            color: active === t.id ? '#e07a00' : '#64748b',
            fontWeight: active === t.id ? 600 : 400, fontSize: 14,
            whiteSpace: 'nowrap', cursor: 'pointer', marginBottom: -2,
            transition: 'all .2s', display: 'flex', alignItems: 'center', gap: 7,
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          {t.icon && <span>{t.icon}</span>}
          {t.label}
          {t.badge !== undefined && t.badge > 0 && (
            <span style={{
              background: '#f4880a', color: '#fff',
              borderRadius: 10, padding: '1px 6px', fontSize: 11, fontWeight: 700,
            }}>
              {t.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

/* ── Banner ────────────────────────────────────────────────────── */
export function Banner({ type = 'info', children }) {
  const CONFIG = {
    info:    ['#e6f7ff', '#bae6fd', '#0369a1'],
    warn:    ['#fffbeb', '#fde68a', '#92400e'],
    success: ['#f0fdf4', '#bbf7d0', '#166534'],
    error:   ['#fff1f0', '#ffa39e', '#cf1322'],
  }
  const [bg, border, color] = CONFIG[type] || CONFIG.info
  return (
    <div style={{
      background: bg, border: `1px solid ${border}`,
      borderRadius: 8, padding: '12px 16px',
      fontSize: 13, color, marginBottom: 16, lineHeight: 1.6,
    }}>
      {children}
    </div>
  )
}

/* ── Divider ───────────────────────────────────────────────────── */
export function Divider({ style = {} }) {
  return (
    <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '20px 0', ...style }} />
  )
}

/* ── SectionHeader ─────────────────────────────────────────────── */
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
      marginBottom: 20, flexWrap: 'wrap', gap: 10,
    }}>
      <div>
        <h3 style={{ fontSize: 19, marginBottom: 4 }}>{title}</h3>
        {subtitle && <p style={{ fontSize: 13, color: '#64748b' }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

/* ── PageWrapper ───────────────────────────────────────────────── */
export function PageWrapper({ children, maxWidth = 1100 }) {
  return (
    <div
      className="anim-fade-up"
      style={{ maxWidth, margin: '0 auto', padding: '36px 24px' }}
    >
      {children}
    </div>
  )
}
