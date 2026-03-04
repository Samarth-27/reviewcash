import { useApp } from '../../hooks/useApp'
import Button from '../ui/Button'
import Card from '../ui/Card'
import ProductCard from '../products/ProductCard'

/* ── HeroSection ───────────────────────────────────────────────── */
export function HeroSection({ navigate }) {
  const stats = [
    ['₹80–₹800', 'Cashback per product'],
    ['20 Days',  'Payment timeline'],
    ['500+',     'Happy reviewers'],
    ['100%',     'Genuine platform'],
  ]

  return (
    <section style={{
      background: '#0d1b2a', padding: '88px 24px',
      textAlign: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 65% 40%, rgba(244,136,10,.14) 0%, transparent 68%)',
        pointerEvents: 'none',
      }} />

      <div className="anim-fade-up" style={{ position: 'relative', maxWidth: 680, margin: '0 auto' }}>
        <div style={{
          display: 'inline-block',
          background: 'rgba(244,136,10,.15)', border: '1px solid rgba(244,136,10,.35)',
          color: '#f4880a', padding: '5px 18px', borderRadius: 20,
          fontSize: 12, fontWeight: 600, letterSpacing: 1.2, marginBottom: 22,
        }}>
          🇮🇳 INDIA'S REVIEW CASHBACK PLATFORM
        </div>

        <h1 style={{ color: '#fff', fontSize: 'clamp(32px, 6vw, 62px)', marginBottom: 18 }}>
          Buy. Review.{' '}
          <span style={{ color: '#f4880a' }}>Earn Cashback.</span>
        </h1>

        <p style={{ color: '#94a3b8', fontSize: 18, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.75 }}>
          Purchase products, post genuine reviews on Amazon & Flipkart, and receive cashback
          directly to your UPI or bank within 20 days.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button size="lg" onClick={() => navigate('products')} icon="🛍">Explore Products</Button>
          <Button size="lg" variant="ghost" onClick={() => navigate('register')} icon="✨">Join Free</Button>
        </div>

        <div style={{ display: 'flex', gap: 40, justifyContent: 'center', marginTop: 52, flexWrap: 'wrap' }}>
          {stats.map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: 'center' }}>
              <div style={{ color: '#f4880a', fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 700 }}>{val}</div>
              <div style={{ color: '#475569', fontSize: 12, marginTop: 2 }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── HowItWorksSection ─────────────────────────────────────────── */
export function HowItWorksSection() {
  const steps = [
    { icon: '🛒', step: 1, title: 'Browse & Buy',        desc: 'Find products listed on our platform. Click Buy Now and purchase from Amazon or Flipkart.' },
    { icon: '📦', step: 2, title: 'Submit Order Proof',   desc: 'After purchasing, return here and upload your order confirmation screenshot with your Order ID.' },
    { icon: '⭐', step: 3, title: 'Post Your Review',     desc: 'Receive the product, post a genuine 4★/5★ review, then upload the review screenshot here.' },
    { icon: '💰', step: 4, title: 'Receive Cashback',     desc: 'Admin verifies your review. Cashback is released to your UPI or bank account within 20 days.' },
  ]

  return (
    <section style={{ maxWidth: 1100, margin: '0 auto', padding: '72px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <h2 style={{ fontSize: 38, marginBottom: 10 }}>How It Works</h2>
        <p style={{ color: '#64748b', fontSize: 16 }}>Four simple steps to earn cashback on every purchase</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
        {steps.map((s) => (
          <Card key={s.step} style={{ position: 'relative', textAlign: 'center', padding: 28 }}>
            <div style={{
              position: 'absolute', top: 16, right: 16, width: 26, height: 26,
              background: '#fdf0dc', color: '#e07a00', borderRadius: '50%',
              fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {s.step}
            </div>
            <div style={{ fontSize: 40, marginBottom: 14 }}>{s.icon}</div>
            <h3 style={{ fontSize: 17, marginBottom: 8 }}>{s.title}</h3>
            <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7 }}>{s.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}

/* ── FeaturedProductsSection ───────────────────────────────────── */
export function FeaturedProductsSection({ navigate, onProductSelect }) {
  const { state } = useApp()
  const featured = state.products.filter((p) => p.active).slice(0, 3)

  return (
    <section style={{ background: '#fdf0dc', padding: '72px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 40, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ fontSize: 36 }}>Featured Products</h2>
            <p style={{ color: '#64748b', marginTop: 4 }}>Top cashback deals this week</p>
          </div>
          <Button onClick={() => navigate('products')} icon="→">View All Products</Button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 22 }}>
          {featured.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onSelect={() => { onProductSelect(p.id); navigate('product') }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── TrustSection ──────────────────────────────────────────────── */
export function TrustSection() {
  const items = [
    { icon: '🔒', title: 'Secure Payments',     desc: 'UPI & bank transfers processed through verified and secure channels.' },
    { icon: '✅', title: 'Verified Reviews',     desc: 'Admin-reviewed process ensures only genuine, quality reviews earn cashback.' },
    { icon: '⚡', title: 'Fast Processing',      desc: 'Cashback released within 20 days of review approval — always on time.' },
    { icon: '🤝', title: 'Transparent System',   desc: 'Full tracking of every order, review, and payment in your dashboard.' },
  ]

  return (
    <section style={{ background: '#0d1b2a', padding: '72px 24px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: 34, marginBottom: 10 }}>Why Thousands Trust ReviewCash</h2>
        <p style={{ color: '#475569', marginBottom: 44 }}>Transparent, secure, and reliable — every single time.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {items.map((x) => (
            <div key={x.title} style={{
              background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)',
              borderRadius: 12, padding: 24,
            }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>{x.icon}</div>
              <div style={{ color: '#fff', fontWeight: 600, marginBottom: 6, fontSize: 15 }}>{x.title}</div>
              <div style={{ color: '#475569', fontSize: 13, lineHeight: 1.65 }}>{x.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
