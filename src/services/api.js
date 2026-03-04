const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

const headers = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('rc_token')}`
})

const call = async (url, options = {}) => {
  const res = await fetch(`${BASE}${url}`, { ...options, headers: headers() })
  return res.json()
}

export const api = {
  // Auth
  login:    (data) => call('/api/auth/login',    { method: 'POST', body: JSON.stringify(data) }),
  register: (data) => call('/api/auth/register', { method: 'POST', body: JSON.stringify(data) }),

  // Products
  getProducts:    ()       => call('/api/products'),
  getAllProducts:  ()       => call('/api/products/all'),
  addProduct:     (data)   => call('/api/products',    { method: 'POST',  body: JSON.stringify(data) }),
  updateProduct:  (id, d)  => call(`/api/products/${id}`, { method: 'PATCH', body: JSON.stringify(d) }),

  // Orders
  submitOrder:    (data)   => call('/api/orders',               { method: 'POST',  body: JSON.stringify(data) }),
  getMyOrders:    ()       => call('/api/orders/mine'),
  getAllOrders:    ()       => call('/api/orders/all'),
  approveOrder:   (id)     => call(`/api/orders/${id}/approve`, { method: 'PATCH' }),
  rejectOrder:    (id, note) => call(`/api/orders/${id}/reject`,{ method: 'PATCH', body: JSON.stringify({ note }) }),
  markDelivered:  (id)     => call(`/api/orders/${id}/delivered`,{ method: 'PATCH' }),

  // Reviews
  submitReview:   (data)   => call('/api/reviews',                { method: 'POST',  body: JSON.stringify(data) }),
  getMyReviews:   ()       => call('/api/reviews/mine'),
  getAllReviews:   ()       => call('/api/reviews/all'),
  approveReview:  (id)     => call(`/api/reviews/${id}/approve`,  { method: 'PATCH' }),
  rejectReview:   (id, fb) => call(`/api/reviews/${id}/reject`,   { method: 'PATCH', body: JSON.stringify({ feedback: fb }) }),

  // Cashback
  getMyCashbacks: ()       => call('/api/cashback/mine'),
  getAllCashbacks: ()       => call('/api/cashback/all'),
  markPaid:       (id, ref)=> call(`/api/cashback/${id}/pay`,     { method: 'PATCH', body: JSON.stringify({ ref }) }),
  withdraw:       (amount) => call('/api/cashback/withdraw',      { method: 'POST',  body: JSON.stringify({ amount }) }),
}