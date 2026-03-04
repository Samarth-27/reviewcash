export default function Footer({ navigate }) {
  const cols = [
    {
      title: 'Platform',
      links: [['Browse Products', 'products'], ['How It Works', 'home'], ['Sign Up Free', 'register']],
    },
    {
      title: 'Support',
      links: [['FAQ', 'home'], ['Contact Us', 'home'], ['Privacy Policy', 'home']],
    },
  ]

  return (
    <footer style={{ background: '#060d14', color: '#475569', padding: '44px 24px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, marginBottom: 36 }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, color: '#fff', fontWeight: 700, marginBottom: 12 }}>
              ReviewCash
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.75, color: '#475569' }}>
              India's trusted product review cashback platform. Earn real money by writing genuine reviews on Amazon & Flipkart.
            </p>
          </div>

          {/* Link Columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <div style={{ color: '#fff', fontWeight: 600, marginBottom: 12, fontSize: 14 }}>{col.title}</div>
              {col.links.map(([label, page]) => (
                <div
                  key={label}
                  onClick={() => navigate(page)}
                  style={{ color: '#475569', fontSize: 13, marginBottom: 8, cursor: 'pointer', transition: 'color .2s' }}
                  onMouseEnter={(e) => (e.target.style.color = '#fff')}
                  onMouseLeave={(e) => (e.target.style.color = '#475569')}
                >
                  {label}
                </div>
              ))}
            </div>
          ))}
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,.07)', margin: '0 0 20px' }} />
        <p style={{ fontSize: 12, textAlign: 'center' }}>
          © 2024 ReviewCash India Pvt. Ltd. · All Rights Reserved ·{' '}
          Helping Indian shoppers earn cashback through genuine product reviews.
        </p>
      </div>
    </footer>
  )
}
