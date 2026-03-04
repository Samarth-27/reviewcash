import { useState } from 'react'
import { useApp } from '../../hooks/useApp'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Field from '../ui/Field'
import Modal from '../ui/Modal'
import Badge from '../ui/Badge'
import { EmptyState, SectionHeader, StatCard } from '../ui/index'
import { currency, today, addDays, uid } from '../../utils/helpers'

/* ── FILTER PILL HELPER ────────────────────────────────────────── */
function FilterPills({ options, active, onChange, counts }) {
  return (
    <div style={{ display: 'flex', gap: 7, marginBottom: 20, flexWrap: 'wrap' }}>
      {options.map((f) => {
        const count = counts[f] ?? 0
        return (
          <button
            key={f}
            onClick={() => onChange(f)}
            style={{
              padding: '6px 14px', borderRadius: 7,
              border: `1.5px solid ${active === f ? '#0d1b2a' : '#e2e8f0'}`,
              background: active === f ? '#0d1b2a' : '#fff',
              color: active === f ? '#fff' : '#0d1b2a',
              fontSize: 12, fontWeight: 500, cursor: 'pointer', transition: 'all .18s',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            {f.replace(/_/g, ' ')}
            {count > 0 && (
              <span style={{ background: 'rgba(255,255,255,.3)', padding: '1px 5px', borderRadius: 8, fontSize: 11, marginLeft: 5 }}>
                {count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

/* ── AdminOrders ───────────────────────────────────────────────── */
export function AdminOrders() {
  const { state, dispatch, notify } = useApp()
  const [filter, setFilter] = useState('pending_verification')
  const [rejectModal, setRejectModal] = useState(null)
  const [note, setNote] = useState('')

  const FILTERS = ['pending_verification', 'verified', 'delivered', 'review_submitted', 'cashback_approved', 'paid', 'rejected', 'all']
  const counts  = Object.fromEntries(FILTERS.map((f) => [f, f === 'all' ? state.orders.length : state.orders.filter((o) => o.status === f).length]))
  const orders  = filter === 'all' ? state.orders : state.orders.filter((o) => o.status === filter)

  const approve = (order) => {
    dispatch({ type: 'UPDATE_ORDER', payload: { ...order, status: 'verified', verifiedAt: today(), adminNote: '' } })
    notify('✅ Order verified successfully!')
  }

  const reject = () => {
    dispatch({ type: 'UPDATE_ORDER', payload: { ...rejectModal, status: 'rejected', adminNote: note } })
    setRejectModal(null); setNote('')
    notify('Order rejected.', 'error')
  }

  return (
    <div className="anim-fade-up">
      <SectionHeader title="Order Management" subtitle="Review and verify user order submissions" />
      <FilterPills options={FILTERS} active={filter} onChange={setFilter} counts={counts} />

      {orders.length === 0 ? (
        <EmptyState icon="📦" title="No orders" description={`No orders with status: ${filter.replace(/_/g, ' ')}`} />
      ) : (
        orders.map((order) => {
          const user    = state.users.find((u) => u.id === order.userId)
          const product = state.products.find((p) => p.id === order.productId)
          return (
            <Card key={order.id} style={{ marginBottom: 14, opacity: order.status === 'rejected' ? .7 : 1 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <img src={product?.image} alt={product?.name} style={{ width: 68, height: 68, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: 15 }}>{product?.name}</strong>
                    <Badge status={order.status} />
                  </div>
                  <div style={{ fontSize: 13, color: '#64748b', display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span>👤 {user?.name} ({user?.email})</span>
                    <span>🆔 {order.externalOrderId}</span>
                    <span>📅 {order.purchaseDate}</span>
                    {order.deliveryDate && <span>📬 {order.deliveryDate}</span>}
                  </div>
                  {order.screenshot && (
                    <img
                      src={order.screenshot} alt="Order proof"
                      style={{ height: 70, borderRadius: 6, cursor: 'pointer', marginTop: 4 }}
                      onClick={() => window.open(order.screenshot)}
                      title="Click to enlarge"
                    />
                  )}
                  {order.adminNote && (
                    <div style={{ fontSize: 12, color: '#cf1322', background: '#fff1f0', padding: '6px 10px', borderRadius: 6, marginTop: 8 }}>
                      Note: {order.adminNote}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, flexShrink: 0, alignItems: 'flex-end' }}>
                  <div style={{ fontWeight: 700, color: '#10b981', fontSize: 15 }}>{currency(product?.cashback || 0)}</div>
                  {order.status === 'pending_verification' && (
                    <>
                      <Button size="sm" variant="success" onClick={() => approve(order)}>✅ Approve</Button>
                      <Button size="sm" variant="danger"  onClick={() => setRejectModal(order)}>❌ Reject</Button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          )
        })
      )}

      <Modal open={!!rejectModal} onClose={() => setRejectModal(null)} title="Reject Order" width={440}>
        <p style={{ fontSize: 14, color: '#64748b', marginBottom: 14 }}>Provide a reason for rejection. This will be shown to the user.</p>
        <Field type="textarea" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Order ID doesn't match product, screenshot is unclear…" />
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setRejectModal(null)}>Cancel</Button>
          <Button variant="danger" onClick={reject}>Confirm Rejection</Button>
        </div>
      </Modal>
    </div>
  )
}

/* ── AdminReviews ──────────────────────────────────────────────── */
export function AdminReviews() {
  const { state, dispatch, notify } = useApp()
  const [filter, setFilter] = useState('submitted')
  const [rejectModal, setRejectModal] = useState(null)
  const [feedback, setFeedback] = useState('')

  const FILTERS = ['submitted', 'approved', 'rejected', 'all']
  const counts  = Object.fromEntries(FILTERS.map((f) => [f, f === 'all' ? state.reviews.length : state.reviews.filter((r) => r.status === f).length]))
  const reviews = filter === 'all' ? state.reviews : state.reviews.filter((r) => r.status === filter)

  const approve = (review) => {
    dispatch({ type: 'UPDATE_REVIEW', payload: { ...review, status: 'approved', reviewedAt: today() } })
    const order = state.orders.find((o) => o.id === review.orderId)
    if (order) {
      dispatch({ type: 'UPDATE_ORDER', payload: { ...order, status: 'cashback_approved' } })
      const product = state.products.find((p) => p.id === order.productId)
      dispatch({
        type: 'ADD_CASHBACK',
        payload: {
          id: 'c' + uid(), orderId: order.id, userId: review.userId,
          amount: product?.cashback || 0, paymentMethod: 'upi',
          scheduledDate: addDays(20), paymentRef: '', status: 'scheduled',
          paidAt: null, createdAt: today(),
        },
      })
      notify(`✅ Review approved! ${currency(product?.cashback || 0)} cashback scheduled for 20 days.`)
    }
  }

  const reject = () => {
    dispatch({ type: 'UPDATE_REVIEW', payload: { ...rejectModal, status: 'rejected', adminFeedback: feedback, reviewedAt: today() } })
    setRejectModal(null); setFeedback('')
    notify('Review rejected.', 'error')
  }

  return (
    <div className="anim-fade-up">
      <SectionHeader title="Review Management" subtitle="Verify user review screenshots and approve cashback" />
      <FilterPills options={FILTERS} active={filter} onChange={setFilter} counts={counts} />

      {reviews.length === 0 ? (
        <EmptyState icon="⭐" title="No reviews" description="Reviews will appear here once users submit their proof." />
      ) : (
        reviews.map((review) => {
          const user    = state.users.find((u) => u.id === review.userId)
          const order   = state.orders.find((o) => o.id === review.orderId)
          const product = state.products.find((p) => p.id === order?.productId)
          return (
            <Card key={review.id} style={{ marginBottom: 16, opacity: review.status !== 'submitted' ? .78 : 1 }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <img
                  src={review.screenshot} alt="Review proof"
                  style={{ width: 140, height: 96, borderRadius: 9, objectFit: 'cover', flexShrink: 0, cursor: 'pointer' }}
                  onClick={() => window.open(review.screenshot)} title="Click to enlarge"
                />
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: 15 }}>{product?.name || 'Unknown Product'}</strong>
                    <Badge status={review.status} />
                  </div>
                  <div style={{ fontSize: 13, color: '#64748b', display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span>👤 {user?.name}</span>
                    <span>📧 {user?.email}</span>
                    <span>📅 {review.submittedAt}</span>
                    <span>💰 {currency(product?.cashback || 0)}</span>
                  </div>
                  {review.reviewLink && (
                    <a href={review.reviewLink} target="_blank" rel="noreferrer" style={{ fontSize: 12, display: 'inline-block', marginBottom: 8 }}>
                      🔗 View Review on Platform →
                    </a>
                  )}
                  {review.reviewText && (
                    <div style={{ fontSize: 13, background: '#f8f7f4', padding: '10px 12px', borderRadius: 7, marginBottom: 8, lineHeight: 1.65 }}>
                      {review.reviewText}
                    </div>
                  )}
                  {review.adminFeedback && (
                    <div style={{ fontSize: 12, color: '#cf1322', background: '#fff1f0', padding: '6px 10px', borderRadius: 6 }}>
                      Feedback: {review.adminFeedback}
                    </div>
                  )}
                </div>
                {review.status === 'submitted' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
                    <Button size="sm" variant="success" onClick={() => approve(review)}>✅ Approve</Button>
                    <Button size="sm" variant="danger"  onClick={() => setRejectModal(review)}>❌ Reject</Button>
                  </div>
                )}
              </div>
            </Card>
          )
        })
      )}

      <Modal open={!!rejectModal} onClose={() => setRejectModal(null)} title="Reject Review" width={460}>
        <p style={{ fontSize: 14, color: '#64748b', marginBottom: 14 }}>Provide clear feedback so the user can understand and resubmit.</p>
        <Field type="textarea" value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="e.g. Screenshot is blurry, review appears inauthentic, rating is below 4 stars…" />
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setRejectModal(null)}>Cancel</Button>
          <Button variant="danger" onClick={reject}>Reject Review</Button>
        </div>
      </Modal>
    </div>
  )
}

/* ── AdminCashback ─────────────────────────────────────────────── */
export function AdminCashback() {
  const { state, dispatch, notify } = useApp()
  const [filter, setFilter]     = useState('scheduled')
  const [payModal, setPayModal] = useState(null)
  const [ref, setRef]           = useState('')

  const FILTERS = ['scheduled', 'paid', 'failed', 'all']
  const allCBs  = [...state.cashbacks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const counts  = Object.fromEntries(FILTERS.map((f) => [f, f === 'all' ? allCBs.length : allCBs.filter((c) => c.status === f).length]))
  const list    = filter === 'all' ? allCBs : allCBs.filter((c) => c.status === filter)
  const totalDue = state.cashbacks.filter((c) => c.status === 'scheduled').reduce((a, c) => a + c.amount, 0)
  const totalPaid = state.cashbacks.filter((c) => c.status === 'paid').reduce((a, c) => a + c.amount, 0)

  const markPaid = () => {
    if (!ref.trim()) return notify('Please enter a transaction reference.', 'warn')
    dispatch({ type: 'UPDATE_CASHBACK', payload: { ...payModal, status: 'paid', paymentRef: ref, paidAt: today() } })
    const order = state.orders.find((o) => o.id === payModal.orderId)
    if (order) dispatch({ type: 'UPDATE_ORDER', payload: { ...order, status: 'paid' } })
    notify(`✅ Payment of ${currency(payModal.amount)} marked as completed!`)
    setPayModal(null); setRef('')
  }

  return (
    <div className="anim-fade-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h3 style={{ fontSize: 19 }}>Cashback Payments</h3>
          <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Manage and process cashback disbursements</p>
        </div>
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '8px 14px', fontSize: 13, color: '#10b981' }}>
          Total Due: <strong style={{ fontSize: 16 }}>{currency(totalDue)}</strong>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12, marginBottom: 20 }}>
        <StatCard label="Scheduled"  value={state.cashbacks.filter((c) => c.status === 'scheduled').length} icon="📅" accent="#3b82f6" />
        <StatCard label="Paid"       value={state.cashbacks.filter((c) => c.status === 'paid').length}      icon="✅" accent="#10b981" />
        <StatCard label="Total Paid" value={currency(totalPaid)}                                             icon="💵" accent="#10b981" />
      </div>

      <FilterPills options={FILTERS} active={filter} onChange={setFilter} counts={counts} />

      {list.length === 0 ? (
        <EmptyState icon="💰" title="No cashbacks" description="Cashbacks appear here after admin approves user reviews." />
      ) : (
        list.map((cb) => {
          const user    = state.users.find((u) => u.id === cb.userId)
          const order   = state.orders.find((o) => o.id === cb.orderId)
          const product = state.products.find((p) => p.id === order?.productId)
          return (
            <Card key={cb.id} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <div style={{ width: 46, height: 46, borderRadius: 10, background: '#fdf0dc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>💰</div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{product?.name || 'Product'}</div>
                  <div style={{ fontSize: 13, color: '#64748b' }}>👤 {user?.name} · UPI: {user?.upi || <em>Not set</em>}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>Due: {cb.scheduledDate} · Method: {cb.paymentMethod} · Created: {cb.createdAt}</div>
                  {cb.paymentRef && <div style={{ fontSize: 12, color: '#10b981', marginTop: 2 }}>✅ Ref: {cb.paymentRef} · Paid: {cb.paidAt}</div>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: '#10b981' }}>{currency(cb.amount)}</div>
                    <Badge status={cb.status} />
                  </div>
                  {cb.status === 'scheduled' && <Button size="sm" onClick={() => setPayModal(cb)} icon="💸">Mark Paid</Button>}
                </div>
              </div>
            </Card>
          )
        })
      )}

      <Modal open={!!payModal} onClose={() => setPayModal(null)} title="Confirm Payment" width={420}>
        <div style={{ background: '#fdf0dc', border: '1px solid rgba(244,136,10,.22)', borderRadius: 8, padding: 16, marginBottom: 18 }}>
          <div style={{ fontSize: 13, color: '#475569' }}>Recipient: <strong>{state.users.find((u) => u.id === payModal?.userId)?.name}</strong></div>
          <div style={{ fontSize: 13, color: '#475569', marginTop: 4 }}>UPI: <strong>{state.users.find((u) => u.id === payModal?.userId)?.upi || 'Not configured'}</strong></div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#10b981', marginTop: 8 }}>{currency(payModal?.amount)}</div>
        </div>
        <Field label="Transaction Reference / UTR *" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="e.g. AXIS1234567890 or UTR number" hint="This reference will be shown to the user as payment confirmation" />
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setPayModal(null)}>Cancel</Button>
          <Button variant="success" onClick={markPaid} icon="✅">Confirm Payment</Button>
        </div>
      </Modal>
    </div>
  )
}

/* ── AdminUsers ────────────────────────────────────────────────── */
export function AdminUsers() {
  const { state } = useApp()
  const users = state.users.filter((u) => u.role === 'user')

  return (
    <div className="anim-fade-up">
      <SectionHeader title={`Registered Users (${users.length})`} subtitle="All user accounts on the platform" />
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr style={{ background: '#0d1b2a' }}>
              {['User', 'Email', 'Phone', 'UPI', 'Wallet', 'Orders', 'Joined'].map((h) => (
                <th key={h} style={{ padding: '11px 14px', textAlign: 'left', color: '#fff', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const orderCount = state.orders.filter((o) => o.userId === u.id).length
              return (
                <tr
                  key={u.id}
                  style={{ borderBottom: '1px solid #e2e8f0', background: '#fff', transition: 'background .15s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#f8f7f4')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '#fff')}
                >
                  <td style={{ padding: '11px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 34, height: 34, background: '#f4880a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 15, flexShrink: 0 }}>
                        {u.name[0]}
                      </div>
                      <strong>{u.name}</strong>
                    </div>
                  </td>
                  <td style={{ padding: '11px 14px', color: '#64748b' }}>{u.email}</td>
                  <td style={{ padding: '11px 14px', color: '#64748b' }}>{u.phone || '—'}</td>
                  <td style={{ padding: '11px 14px', fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>{u.upi || <span style={{ color: '#cbd5e1' }}>—</span>}</td>
                  <td style={{ padding: '11px 14px', color: '#10b981', fontWeight: 600 }}>{currency(u.wallet)}</td>
                  <td style={{ padding: '11px 14px' }}>{orderCount}</td>
                  <td style={{ padding: '11px 14px', color: '#94a3b8', fontSize: 12 }}>{u.joined}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
