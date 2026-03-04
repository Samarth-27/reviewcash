import { useState } from 'react'
import { useApp } from '../hooks/useApp'
import Footer from '../components/layout/Footer'
import { TabBar, PageWrapper, EmptyState } from '../components/ui/index'
import AdminDashboard from './admin/AdminDashboard'
import AdminProducts from '../components/admin/AdminProducts'
import { AdminOrders, AdminReviews, AdminCashback, AdminUsers } from '../components/admin/AdminManagers'

export default function AdminPanel({ navigate }) {
  const { state } = useApp()
  const { currentUser } = state
  const [activeTab, setActiveTab] = useState('dashboard')

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <>
        <PageWrapper>
          <EmptyState icon="🚫" title="Admin Access Only" description="Please sign in with an admin account to view this page." />
        </PageWrapper>
        <Footer navigate={navigate} />
      </>
    )
  }

  const pendingOrders  = state.orders.filter((o) => o.status === 'pending_verification').length
  const pendingReviews = state.reviews.filter((r) => r.status === 'submitted').length
  const dueCashbacks   = state.cashbacks.filter((c) => c.status === 'scheduled').length

  const tabs = [
    { id: 'dashboard', label: 'Dashboard',  icon: '📊' },
    { id: 'products',  label: 'Products',   icon: '🛍',  badge: state.products.length },
    { id: 'orders',    label: 'Orders',     icon: '📦',  badge: pendingOrders },
    { id: 'reviews',   label: 'Reviews',    icon: '⭐',  badge: pendingReviews },
    { id: 'cashback',  label: 'Cashback',   icon: '💰',  badge: dueCashbacks },
    { id: 'users',     label: 'Users',      icon: '👥',  badge: state.users.filter((u) => u.role === 'user').length },
  ]

  return (
    <>
      <PageWrapper maxWidth={1200}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 26 }}>
          <div style={{
            width: 48, height: 48, background: '#0d1b2a', borderRadius: 11,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
          }}>
            🛡
          </div>
          <div>
            <h1 style={{ fontSize: 26 }}>Admin Panel</h1>
            <p style={{ color: '#64748b', fontSize: 13 }}>Manage the entire ReviewCash platform</p>
          </div>
        </div>

        <TabBar tabs={tabs} active={activeTab} onChange={setActiveTab} />

        {activeTab === 'dashboard' && <AdminDashboard setTab={setActiveTab} />}
        {activeTab === 'products'  && <AdminProducts />}
        {activeTab === 'orders'    && <AdminOrders />}
        {activeTab === 'reviews'   && <AdminReviews />}
        {activeTab === 'cashback'  && <AdminCashback />}
        {activeTab === 'users'     && <AdminUsers />}
      </PageWrapper>
      <Footer navigate={navigate} />
    </>
  )
}
