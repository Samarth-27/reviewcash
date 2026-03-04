import { useApp } from '../../hooks/useApp'
import Card from '../../components/ui/Card'
import { StatCard, SectionHeader } from '../../components/ui/index'
import { currency } from '../../utils/helpers'

export default function AdminDashboard({ setTab }) {
  const { state } = useApp()
  const pendingOrders  = state.orders.filter((o) => o.status === 'pending_verification').length
  const pendingReviews = state.reviews.filter((r) => r.status === 'submitted').length
  const cashbacksDue   = state.cashbacks.filter((c) => c.status === 'scheduled').length
  const totalPaid      = state.cashbacks.filter((c) => c.status === 'paid').reduce((a, c) => a + c.amount, 0)
  const scheduledTotal = state.cashbacks.filter((c) => c.status === 'scheduled').reduce((a, c) => a + c.amount, 0)

  const actionItems = [
    { count: pendingOrders,  label: 'orders awaiting verification', tab: 'orders',   color: '#d46b08' },
    { count: pendingReviews, label: 'reviews awaiting approval',    tab: 'reviews',  color: '#7c3aed' },
    { count: cashbacksDue,   label: 'cashbacks ready for payment',  tab: 'cashback', color: '#3b82f6' },
  ]

  const overview = [
    ['Active Products',    state.products.filter((p) => p.active).length],
    ['Inactive Products',  state.products.filter((p) => !p.active).length],
    ['Total Users',        state.users.filter((u) => u.role === 'user').length],
    ['Reviews Approved',   state.reviews.filter((r) => r.status === 'approved').length],
    ['Reviews Rejected',   state.reviews.filter((r) => r.status === 'rejected').length],
    ['Payments Completed', state.cashbacks.filter((c) => c.status === 'paid').length],
  ]

  return (
    <div className="anim-fade-up">
      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 14, marginBottom: 28 }}>
        <StatCard label="Total Orders"      value={state.orders.length} icon="📦" accent="#f4880a" />
        <StatCard label="Pending Verif."    value={pendingOrders}       icon="⏳" accent="#d46b08" />
        <StatCard label="Pending Reviews"   value={pendingReviews}      icon="⭐" accent="#7c3aed" />
        <StatCard label="Cashbacks Due"     value={cashbacksDue}        icon="💰" accent="#3b82f6" />
        <StatCard label="Total Paid Out"    value={currency(totalPaid)} icon="✅" accent="#10b981" />
        <StatCard label="Sched. Payouts"    value={currency(scheduledTotal)} icon="📅" accent="#cf1322" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        {/* Action Required */}
        <Card>
          <SectionHeader title="🔥 Action Required" subtitle="Items needing your immediate attention" />
          {actionItems.map((a) => (
            <div
              key={a.tab}
              onClick={() => setTab(a.tab)}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #e2e8f0', cursor: 'pointer' }}
            >
              <span style={{ fontSize: 14 }}>
                <strong style={{ color: a.color, fontSize: 17 }}>{a.count}</strong> {a.label}
              </span>
              <span style={{ color: a.color, fontWeight: 600, fontSize: 13 }}>Go →</span>
            </div>
          ))}
        </Card>

        {/* Platform Overview */}
        <Card>
          <SectionHeader title="📊 Platform Overview" />
          {overview.map(([label, val]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid #e2e8f0', fontSize: 14 }}>
              <span style={{ color: '#64748b' }}>{label}</span>
              <strong>{val}</strong>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}
