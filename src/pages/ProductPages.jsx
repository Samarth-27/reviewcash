import { useState, useMemo } from 'react'
import { useApp } from '../hooks/useApp'
import ProductCard from '../components/products/ProductCard'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Footer from '../components/layout/Footer'
import { EmptyState, PageWrapper, Banner } from '../components/ui/index'
import { currency } from '../utils/helpers'

/* ── ProductsPage ──────────────────────────────────────────────── */
export function ProductsPage({ navigate, onProductSelect }) {
  const { state } = useApp()
  const [query,    setQuery]    = useState('')
  const [category, setCategory] = useState('All')
  const [platform, setPlatform] = useState('All')
  const [sort,     setSort]     = useState('cashback')

  const categories = useMemo(() => ['All', ...new Set(state.products.map((p) => p.category))], [state.products])

  const filtered = useMemo(() => {
    let list = state.products.filter((p) => p.active)
    if (query)           list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    if (category !== 'All') list = list.filter((p) => p.category === category)
    if (platform !== 'All') list = list.filter((p) => p.platform === platform)
    return [...list].sort((a, b) => sort === 'cashback' ? b.cashback - a.cashback : a.originalPrice - b.originalPrice)
  }, [state.products, query, category, platform, sort])

  return (
    <>
      <PageWrapper>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 38, marginBottom: 6 }}>All Products</h1>
          <p style={{ color: '#64748b' }}>Browse deals and earn cashback by writing genuine reviews</p>
        </div>

        {/* Filters */}
        <Card style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="🔍  Search products…"
              style={{ flex: 1, minWidth: 180, padding: '10px 16px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif' }}
            />
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              style={{ padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 13, background: '#fff', fontFamily: 'DM Sans, sans-serif' }}
            >
              {['All', 'Amazon', 'Flipkart'].map((p) => <option key={p}>{p}</option>)}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{ padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 13, background: '#fff', fontFamily: 'DM Sans, sans-serif' }}
            >
              <option value="cashback">Sort: Highest Cashback</option>
              <option value="price">Sort: Lowest Price</option>
            </select>
          </div>
          {/* Category Pills */}
          <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                style={{
                  padding: '6px 14px', borderRadius: 7,
                  border: `1.5px solid ${category === c ? '#f4880a' : '#e2e8f0'}`,
                  background: category === c ? '#fdf0dc' : '#fff',
                  color: category === c ? '#e07a00' : '#0d1b2a',
                  fontSize: 13, fontWeight: category === c ? 600 : 400,
                  cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </Card>

        {/* Results */}
        {filtered.length === 0 ? (
          <EmptyState icon="🔍" title="No products found" description="Try changing your search or filter options." />
        ) : (
          <>
            <p style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>
              {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 22 }}>
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onSelect={() => { onProductSelect(p.id); navigate('product') }}
                />
              ))}
            </div>
          </>
        )}
      </PageWrapper>
      <Footer navigate={navigate} />
    </>
  )
}

/* ── ProductDetailPage ─────────────────────────────────────────── */
export function ProductDetailPage({ productId, navigate }) {
  const { state } = useApp()
  const product = state.products.find((p) => p.id === productId)

  if (!product) return (
    <PageWrapper>
      <Banner type="error">Product not found. <button onClick={() => navigate('products')} style={{ background: 'none', border: 'none', color: '#f4880a', cursor: 'pointer', fontWeight: 600 }}>← Go back</button></Banner>
    </PageWrapper>
  )

  return (
    <>
      <PageWrapper maxWidth={1000}>
        <button
          onClick={() => navigate('products')}
          style={{ background: 'none', border: 'none', color: '#64748b', fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24, fontFamily: 'DM Sans, sans-serif' }}
        >
          ← Back to Products
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' }}>
          {/* Left: Image + Cashback box */}
          <div>
            <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: 14, boxShadow: '0 4px 20px rgba(0,0,0,.12)' }} />
            <div style={{ marginTop: 16, background: '#fdf0dc', border: '1px solid rgba(244,136,10,.22)', borderRadius: 10, padding: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#e07a00', marginBottom: 6 }}>💰 Cashback Offer Details</div>
              <div style={{ fontSize: 13, color: '#0d1b2a', lineHeight: 1.7 }}>
                Purchase this product and submit a genuine review to receive{' '}
                <strong>{currency(product.cashback)}</strong> cashback to your UPI or bank account within 20 days.
              </div>
              <div style={{ marginTop: 10, fontSize: 12, color: '#64748b' }}>
                Max {product.maxPerDay} cashbacks available per day · {product.platform} platform
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div>
            <div style={{ fontSize: 11, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: .6, marginBottom: 6 }}>
              {product.category} · {product.platform}
            </div>
            <h1 style={{ fontSize: 28, lineHeight: 1.3, marginBottom: 14 }}>{product.name}</h1>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 14, color: '#94a3b8', textDecoration: 'line-through' }}>{currency(product.originalPrice)}</span>
              <span style={{ background: '#f0fdf4', color: '#10b981', padding: '5px 14px', borderRadius: 20, fontSize: 15, fontWeight: 700 }}>
                {currency(product.cashback)} Cashback
              </span>
              <span style={{ background: product.active ? '#f0fdf4' : '#f5f5f5', color: product.active ? '#10b981' : '#888', padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                {product.active ? '● Active' : '○ Inactive'}
              </span>
            </div>

            <p style={{ color: '#64748b', marginBottom: 22, lineHeight: 1.8, fontSize: 14 }}>{product.description}</p>

            {/* Instructions */}
            <div style={{ background: '#fdf0dc', border: '1px solid rgba(244,136,10,.22)', borderRadius: 10, padding: 18, marginBottom: 22 }}>
              <h3 style={{ fontSize: 15, marginBottom: 10, color: '#e07a00' }}>📋 Review Instructions</h3>
              {product.instructions.split('\n').map((line, i) => (
                <p key={i} style={{ fontSize: 13, color: '#0d1b2a', lineHeight: 1.75, marginBottom: 4 }}>{line}</p>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Button
                onClick={() => window.open(product.purchaseLink, '_blank')}
                icon="🛒"
                style={{ flex: 1, justifyContent: 'center' }}
              >
                Buy on {product.platform}
              </Button>
              <Button
                variant="dark"
                onClick={() => navigate('dashboard')}
                icon="📤"
                style={{ flex: 1, justifyContent: 'center' }}
              >
                Submit Order Proof
              </Button>
            </div>
            <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 10 }}>
              ⚠️ After purchasing on {product.platform}, return here to submit your order proof and begin the cashback process.
            </p>
          </div>
        </div>
      </PageWrapper>
      <Footer navigate={navigate} />
    </>
  )
}
