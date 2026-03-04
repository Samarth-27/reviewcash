import { useApp } from '../../hooks/useApp'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { StatCard, SectionHeader } from '../ui/index'
import { currency } from '../../utils/helpers'

export default function DashboardOverview({ myOrders, myReviews, myCashbacks, setTab, navigate, onProductSelect }) {
  const { state } = useApp()
  const earned     = myCashbacks.filter((c) => c.status === 'paid').reduce((a, c) => a + c.amount, 0)
  const pendingAmt = myCashbacks.filter((c) => c.status === 'scheduled').reduce((a, c) => a + c.amount, 0)
  const needReview = myOrders.filter((o) => o.status === 'delivered').length

  return (
    <div className="anim-fade-up">
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14, marginBottom: 28 }}>
        <StatCard label="Total Orders"     value={myOrders.length}          icon="📦" accent="#f4880a" />
        <StatCard label="Needs Review"     value={needReview}               icon="⭐" accent="#7c3aed" />
        <StatCard label="Total Earned"     value={currency(earned)}         icon="✅" accent="#10b981" />
        <StatCard label="Pending Cashback" value={currency(pendingAmt)}     icon="⏳" accent="#3b82f6" />
      </div>

      {/* Recent Orders */}
      {myOrders.length > 0 && (
        <Card style={{ marginBottom: 20 }}>
          <SectionHeader
            title="Recent Orders"
            action={<Button size="sm" variant="secondary" onClick={() => setTab('orders')}>View all →</Button>}
          />
          {myOrders.slice(0, 4).map((order) => {
            const product = state.products.find((p) => p.id === order.productId)
            return (
              <div key={order.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 0', borderBottom: '1px solid #e2e8f0',
              }}>
                <img
                  src={product?.image}
                  alt={product?.name}
                  style={{ width: 46, height: 46, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {product?.name}
                  </div>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>#{order.externalOrderId}</div>
                </div>
                <Badge status={order.status} />
              </div>
            )
          })}
        </Card>
      )}

      {/* Quick Browse Products */}
      <Card>
        <SectionHeader
          title="Available Products"
          action={<Button size="sm" variant="secondary" onClick={() => navigate('products')}>Browse All →</Button>}
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10 }}>
          {state.products.filter((p) => p.active).slice(0, 6).map((p) => (
            <div
              key={p.id}
              onClick={() => { onProductSelect(p.id); navigate('product') }}
              style={{ padding: 10, border: '1px solid #e2e8f0', borderRadius: 10, cursor: 'pointer', transition: 'all .2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#f4880a'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(244,136,10,.15)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <img src={p.image} alt={p.name} style={{ width: '100%', height: 70, objectFit: 'cover', borderRadius: 6, marginBottom: 7 }} />
              <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.35, marginBottom: 3 }}>{p.name}</div>
              <div style={{ fontSize: 13, color: '#10b981', fontWeight: 700 }}>{currency(p.cashback)}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
