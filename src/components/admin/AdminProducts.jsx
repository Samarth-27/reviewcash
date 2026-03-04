import { useState } from 'react'
import { useApp } from '../../hooks/useApp'
import Button from '../ui/Button'
import Field from '../ui/Field'
import SelectField from '../ui/SelectField'
import Modal from '../ui/Modal'
import { SectionHeader } from '../ui/index'
import { currency, uid } from '../../utils/helpers'

export default function AdminProducts() {
  const { state, dispatch, notify } = useApp()
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const blank = { name: '', category: '', platform: 'Amazon', originalPrice: '', cashback: '', purchaseLink: '', description: '', instructions: '', maxPerDay: 10 }
  const [form, setForm] = useState(blank)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const openAdd  = () => { setEditing(null); setForm(blank); setModal(true) }
  const openEdit = (p) => { setEditing(p); setForm({ ...p }); setModal(true) }

  const save = () => {
    if (!form.name || !form.cashback) return notify('Name and cashback amount are required.', 'warn')
    const product = {
      ...form,
      id:            editing?.id || 'p' + uid(),
      originalPrice: Number(form.originalPrice),
      cashback:      Number(form.cashback),
      maxPerDay:     Number(form.maxPerDay),
      image:         editing?.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      active:        editing?.active !== undefined ? editing.active : true,
    }
    dispatch({ type: editing ? 'UPDATE_PRODUCT' : 'ADD_PRODUCT', payload: product })
    notify(editing ? '✅ Product updated!' : '✅ New product added!')
    setModal(false)
  }

  const toggle = (p) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: { ...p, active: !p.active } })
    notify(`Product ${!p.active ? 'activated' : 'deactivated'}.`)
  }

  return (
    <div className="anim-fade-up">
      <SectionHeader
        title={`Products (${state.products.length})`}
        subtitle="Manage all listed products on the platform"
        action={<Button onClick={openAdd} icon="+">Add Product</Button>}
      />

      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr style={{ background: '#0d1b2a' }}>
              {['Product', 'Platform', 'Price', 'Cashback', 'Max/Day', 'Status', 'Actions'].map((h) => (
                <th key={h} style={{ padding: '11px 14px', textAlign: 'left', color: '#fff', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.products.map((p) => (
              <tr
                key={p.id}
                style={{ borderBottom: '1px solid #e2e8f0', background: '#fff', transition: 'background .15s' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#f8f7f4')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#fff')}
              >
                <td style={{ padding: '11px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <img src={p.image} alt={p.name} style={{ width: 42, height: 42, borderRadius: 7, objectFit: 'cover', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: 600, maxWidth: 220, lineHeight: 1.3 }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: '#94a3b8' }}>{p.category}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '11px 14px' }}>{p.platform}</td>
                <td style={{ padding: '11px 14px' }}>{currency(p.originalPrice)}</td>
                <td style={{ padding: '11px 14px' }}><strong style={{ color: '#10b981' }}>{currency(p.cashback)}</strong></td>
                <td style={{ padding: '11px 14px' }}>{p.maxPerDay}/day</td>
                <td style={{ padding: '11px 14px' }}>
                  <span style={{
                    background: p.active ? '#f0fdf4' : '#f5f5f5',
                    color: p.active ? '#10b981' : '#888',
                    padding: '3px 9px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                  }}>
                    {p.active ? '● Active' : '○ Inactive'}
                  </span>
                </td>
                <td style={{ padding: '11px 14px' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <Button size="sm" variant="secondary" onClick={() => openEdit(p)}>Edit</Button>
                    <Button size="sm" variant={p.active ? 'danger' : 'success'} onClick={() => toggle(p)}>
                      {p.active ? 'Disable' : 'Enable'}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Product' : 'Add New Product'} width={600}>
        <Field label="Product Name *" value={form.name} onChange={set('name')} placeholder="e.g. boAt Airdopes 141" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Category" value={form.category} onChange={set('category')} placeholder="Electronics" />
          <SelectField label="Platform" value={form.platform} onChange={set('platform')}>
            <option>Amazon</option><option>Flipkart</option><option>Meesho</option><option>Other</option>
          </SelectField>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <Field label="Original Price (₹)" type="number" value={form.originalPrice} onChange={set('originalPrice')} placeholder="1499" />
          <Field label="Cashback Amount (₹) *" type="number" value={form.cashback} onChange={set('cashback')} placeholder="299" />
          <Field label="Max Per Day" type="number" value={form.maxPerDay} onChange={set('maxPerDay')} />
        </div>
        <Field label="Purchase Link" value={form.purchaseLink} onChange={set('purchaseLink')} placeholder="https://amazon.in/..." />
        <Field label="Description" type="textarea" value={form.description} onChange={set('description')} placeholder="Product description..." />
        <Field label="Review Instructions" type="textarea" rows={5} value={form.instructions} onChange={set('instructions')} placeholder="Step-by-step review instructions for the buyer..." />
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <Button variant="secondary" onClick={() => setModal(false)}>Cancel</Button>
          <Button onClick={save}>{editing ? 'Save Changes' : 'Add Product'}</Button>
        </div>
      </Modal>
    </div>
  )
}
