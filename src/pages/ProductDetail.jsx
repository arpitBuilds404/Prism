import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { fetchProduct } from '../hooks/useProducts'
import { useCart } from '../context/CartContext'
import { formatPrice, formatCategory, categoryEmoji } from '../utils/helpers'
import StarRating from '../components/StarRating'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, isInCart, cart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [added, setAdded] = useState(false)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchProduct(id)
      .then(data => { setProduct(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [id])

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  if (loading) return (
    <div className="container" style={{ padding: '48px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, maxWidth: 900, margin: '0 auto' }}>
        <div className="skeleton" style={{ aspectRatio: '1', borderRadius: 16 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="skeleton" style={{ height: 20, width: '40%' }} />
          <div className="skeleton" style={{ height: 32, width: '90%' }} />
          <div className="skeleton" style={{ height: 24, width: '70%' }} />
          <div className="skeleton" style={{ height: 16, width: '60%' }} />
          <div className="skeleton" style={{ height: 80, borderRadius: 12, marginTop: 16 }} />
        </div>
      </div>
    </div>
  )

  if (error || !product) return (
    <div className="container empty-state" style={{ paddingTop: 80 }}>
      <div className="icon">😕</div>
      <h3>Product not found</h3>
      <p>{error || 'This product may have been removed'}</p>
      <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/')}>
        ← Back to Shop
      </button>
    </div>
  )

  const inCart = isInCart(product.id)
  const cartItem = cart.find(i => i.id === product.id)
  const emoji = categoryEmoji[product.category] || '🏷'

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Breadcrumb */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text3)' }}>
          <Link to="/" style={{ color: 'var(--text3)', textDecoration: 'none' }}>Shop</Link>
          <span>›</span>
          <span>{formatCategory(product.category)}</span>
          <span>›</span>
          <span style={{ color: 'var(--text)', fontWeight: 500 }}>{product.title.slice(0, 40)}…</span>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(280px, 420px) 1fr',
          gap: 48,
          maxWidth: 960,
          margin: '0 auto',
        }} className="product-detail-grid">
          {/* Image */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 20,
            padding: 48,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            minHeight: 360,
            position: 'relative',
          }}>
            <img
              src={product.image}
              alt={product.title}
              style={{ maxWidth: '100%', maxHeight: 320, objectFit: 'contain' }}
            />
            <span style={{
              position: 'absolute', top: 16, left: 16,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '4px 10px',
              fontSize: 12,
              fontFamily: 'Syne, sans-serif',
              fontWeight: 600,
              color: 'var(--text2)',
            }}>
              {emoji} {formatCategory(product.category)}
            </span>
          </div>

          {/* Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, animation: 'fadeInUp 0.4s ease' }}>
            <div>
              <div style={{
                fontSize: 12, fontFamily: 'Syne, sans-serif', fontWeight: 700,
                color: 'var(--text3)', letterSpacing: '0.06em', textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                Product #{product.id}
              </div>
              <h1 style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700, fontSize: 'clamp(20px, 3vw, 28px)',
                letterSpacing: '-0.02em', lineHeight: 1.3,
                color: 'var(--text)',
              }}>{product.title}</h1>
            </div>

            <StarRating rating={product.rating?.rate} count={product.rating?.count} size="lg" />

            <div style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 800, fontSize: 36,
              color: 'var(--accent)',
              letterSpacing: '-0.03em',
            }}>
              {formatPrice(product.price)}
            </div>

            <p style={{
              color: 'var(--text2)', fontSize: 15, lineHeight: 1.7,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 12, padding: '16px',
            }}>
              {product.description}
            </p>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { label: 'Rating', value: `${product.rating?.rate}/5` },
                { label: 'Reviews', value: product.rating?.count },
                { label: 'Category', value: formatCategory(product.category) },
              ].map(s => (
                <div key={s.label} style={{
                  flex: 1, background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 10, padding: '12px',
                  textAlign: 'center',
                }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: 'var(--text)' }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Qty + Add */}
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{
                display: 'flex', alignItems: 'center',
                border: '1px solid var(--border)',
                borderRadius: 8, overflow: 'hidden',
                background: 'var(--surface)',
              }}>
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  style={{ width: 40, height: 44, background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'var(--text2)', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.target.style.background = 'var(--bg2)'}
                  onMouseLeave={e => e.target.style.background = 'none'}
                >−</button>
                <span style={{ width: 40, textAlign: 'center', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16 }}>{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  style={{ width: 40, height: 44, background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'var(--text2)', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.target.style.background = 'var(--bg2)'}
                  onMouseLeave={e => e.target.style.background = 'none'}
                >+</button>
              </div>

              <button
                onClick={handleAdd}
                className="btn btn-primary"
                style={{ flex: 1, justifyContent: 'center', padding: '12px 24px', fontSize: 15, background: added ? 'var(--green)' : 'var(--accent)' }}
              >
                {added ? '✓ Added to Cart!' : `Add ${qty > 1 ? `${qty}x ` : ''}to Cart`}
              </button>
            </div>

            {inCart && (
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 14px',
                background: 'var(--green-bg)',
                border: '1px solid var(--green)',
                borderRadius: 8,
                fontSize: 13,
              }}>
                <span style={{ color: 'var(--green)', fontWeight: 600 }}>
                  ✓ {cartItem?.qty || 0}x in your cart
                </span>
                <Link to="/cart" style={{ color: 'var(--green)', fontWeight: 700, textDecoration: 'none', fontSize: 13 }}>
                  View Cart →
                </Link>
              </div>
            )}

            <button
              onClick={() => navigate('/')}
              className="btn btn-ghost"
              style={{ alignSelf: 'flex-start' }}
            >
              ← Continue Shopping
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .product-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
