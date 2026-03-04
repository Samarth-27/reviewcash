import { useState } from 'react'
import { useApp } from '../../hooks/useApp'
import Button from '../ui/Button'
import { currency } from '../../utils/helpers'

export default function Navbar({ currentPage, navigate }) {
  const { state, dispatch } = useApp()
  const { currentUser } = state
  const [dropOpen, setDropOpen] = useState(false)

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
    navigate('home')
    setDropOpen(false)
  }

  const navLink = (page, label) => (
    <button
      key={page}
      onClick={() => navigate(page)}
      style={{
        background: currentPage === page ? 'rgba(244,136,10,.18)' : 'transparent',
        border: 'none',
        color: currentPage === page ? '#f4880a' : '#94a3b8',
        padding: '6px 14px', borderRadius: 6,
        fontSize: 14, fontWeight: currentPage === page ? 600 : 400,
        cursor: 'pointer', transition: 'all .2s',
        fontFamily: 'DM Sans, sans-serif',
      }}
    >
      {label}
    </button>
  )

  return (
    <nav style={{
      background: '#0d1b2a', position: 'sticky', top: 0, zIndex: 500,
      boxShadow: '0 2px 16px rgba(0,0,0,.25)',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 24px',
        height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <div
          onClick={() => navigate('home')}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <div style={{
            width: 36, height: 36, background: '#f4880a', borderRadius: 9,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Playfair Display, serif', fontWeight: 800, color: '#fff', fontSize: 20,
          }}>
            R
          </div>
          <span style={{ color: '#fff', fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700 }}>
            ReviewCash
          </span>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {navLink('home', 'Home')}
          {navLink('products', 'Products')}

          {currentUser ? (
            <>
              {currentUser.role === 'admin'
                ? navLink('admin', '🛡 Admin')
                : navLink('dashboard', '📊 Dashboard')
              }

              {/* User Dropdown */}
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setDropOpen(!dropOpen)}
                  style={{
                    background: 'rgba(255,255,255,.1)', border: 'none', color: '#fff',
                    padding: '6px 12px', borderRadius: 7, fontSize: 14, fontWeight: 500,
                    display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                >
                  <span style={{
                    width: 28, height: 28, background: '#f4880a', borderRadius: '50%',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, fontWeight: 700,
                  }}>
                    {currentUser.name[0]}
                  </span>
                  {currentUser.name.split(' ')[0]} ▾
                </button>

                {dropOpen && (
                  <div
                    className="anim-fade-up"
                    style={{
                      position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                      background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10,
                      minWidth: 195, boxShadow: '0 8px 32px rgba(0,0,0,.15)',
                      overflow: 'hidden', zIndex: 600,
                    }}
                  >
                    <div style={{ padding: '10px 16px', fontSize: 12, color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>
                      {currentUser.email}
                    </div>
                    <div style={{ padding: '8px 16px', fontSize: 12, borderBottom: '1px solid #e2e8f0' }}>
                      Wallet: <strong style={{ color: '#10b981' }}>{currency(currentUser.wallet)}</strong>
                    </div>
                    <button
                      onClick={logout}
                      style={{
                        display: 'block', width: '100%', padding: '10px 16px',
                        background: 'none', border: 'none', textAlign: 'left',
                        color: '#cf1322', fontSize: 14, cursor: 'pointer',
                        fontFamily: 'DM Sans, sans-serif',
                      }}
                    >
                      🚪 Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('login')}>Login</Button>
              <Button size="sm" onClick={() => navigate('register')}>Sign Up</Button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
