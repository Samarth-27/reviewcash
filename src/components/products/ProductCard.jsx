import { useState } from 'react'
import Button from '../ui/Button'
import { currency } from '../../utils/helpers'

export default function ProductCard({ product, onSelect }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0',
        overflow: 'hidden', cursor: 'pointer', transition: 'all .22s',
        transform: hovered ? 'translateY(-5px)' : 'none',
        boxShadow: hovered ? '0 12px 40px rgba(0,0,0,.14)' : '0 1px 4px rgba(0,0,0,.07)',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: 200, objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', top: 10, left: 10,
          background: '#f4880a', color: '#fff',
          padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700,
        }}>
          {product.platform}
        </div>
        <div style={{
          position: 'absolute', top: 10, right: 10,
          background: '#fff', color: '#10b981',
          padding: '3px 10px', borderRadius: 6, fontSize: 13, fontWeight: 700,
          boxShadow: '0 1px 4px rgba(0,0,0,.12)',
        }}>
          {currency(product.cashback)} CB
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: 18 }}>
        <div style={{ fontSize: 11, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: .6, marginBottom: 4 }}>
          {product.category}
        </div>
        <h3 className="truncate-2" style={{ fontSize: 15, marginBottom: 8, lineHeight: 1.4 }}>
          {product.name}
        </h3>
        <p className="truncate-2" style={{ fontSize: 13, color: '#64748b', marginBottom: 14, lineHeight: 1.6 }}>
          {product.description}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: 12, color: '#94a3b8', textDecoration: 'line-through' }}>
              {currency(product.originalPrice)}
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#10b981', marginLeft: 6 }}>
              +{currency(product.cashback)} back
            </span>
          </div>
          <Button size="sm">View Deal</Button>
        </div>
      </div>
    </div>
  )
}
