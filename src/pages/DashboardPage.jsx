import { useState, useMemo } from 'react'
import { useApp } from '../hooks/useApp'
import Footer from '../components/layout/Footer'
import { TabBar, PageWrapper } from '../components/ui/index'
import DashboardOverview from '../components/dashboard/DashboardOverview'
import { SubmitOrderTab, MyOrdersTab, MyReviewsTab, MyCashbackTab, ProfileTab } from '../components/dashboard/DashboardTabs'

export default function DashboardPage({ navigate, onProductSelect }) {
  const { state } = useApp()
  const { currentUser } = state
  const [activeTab, setActiveTab] = useState('overview')

  // Hooks must always run before any conditional return
const myOrders    = useMemo(() => state.orders.filter(o => o.userId === currentUser?.id),    [state.orders, currentUser?.id])
const myReviews   = useMemo(() => state.reviews.filter(r => r.userId === currentUser?.id),   [state.reviews, currentUser?.id])
const myCashbacks = useMemo(() => state.cashbacks.filter(c => c.userId === currentUser?.id), [state.cashbacks, currentUser?.id])

if (!currentUser) {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ marginBottom: 16, color: '#64748b' }}>Please sign in to continue.</p>
        <button onClick={() => navigate('login')} style={{ background: '#f4880a', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
          Sign In
        </button>
      </div>
    </div>
  )
}

  const tabs = [
    { id: 'overview', label: 'Overview',      icon: '📊' },
    { id: 'submit',   label: 'Submit Order',  icon: '📦' },
    { id: 'orders',   label: 'My Orders',     icon: '🗂',  badge: myOrders.length },
    { id: 'reviews',  label: 'Reviews',       icon: '⭐',  badge: myReviews.length },
    { id: 'cashback', label: 'Cashback',      icon: '💰',  badge: myCashbacks.length },
    { id: 'profile',  label: 'Profile',       icon: '👤' },
  ]

  return (
    <>
      <PageWrapper>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 30 }}>Welcome, {currentUser.name.split(' ')[0]} 👋</h1>
          <p style={{ color: '#64748b', marginTop: 4, fontSize: 14 }}>
            Track your orders, reviews, and cashbacks all in one place.
          </p>
        </div>

        <TabBar tabs={tabs} active={activeTab} onChange={setActiveTab} />

        {activeTab === 'overview' && (
          <DashboardOverview
            myOrders={myOrders}
            myReviews={myReviews}
            myCashbacks={myCashbacks}
            setTab={setActiveTab}
            navigate={navigate}
            onProductSelect={onProductSelect}
          />
        )}
        {activeTab === 'submit'   && <SubmitOrderTab setTab={setActiveTab} />}
        {activeTab === 'orders'   && <MyOrdersTab myOrders={myOrders} setTab={setActiveTab} />}
        {activeTab === 'reviews'  && <MyReviewsTab myOrders={myOrders} myReviews={myReviews} />}
        {activeTab === 'cashback' && <MyCashbackTab myCashbacks={myCashbacks} />}
        {activeTab === 'profile'  && <ProfileTab />}
      </PageWrapper>
      <Footer navigate={navigate} />
    </>
  )
}
