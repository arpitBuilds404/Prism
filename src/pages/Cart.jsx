import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice, truncate } from '../utils/helpers'

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, totalItems, totalPrice } = useCart()

  if (cart.length === 0) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="empty-state">
        <div className="icon">🛍️</div>
        <h3>Your cart is empty</h3>
        <p>Add some products to get started</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 20, textDecoration: 'none' }}>
          Browse Products
        </Link>
      </div>
    </div>
  )

  const shipping = totalPrice > 50 ? 0 : 4.99
  const tax = totalPrice * 0.08
  const total = totalPrice + shipping + tax

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ padding: '32px 24px 28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <h1 style={{
                fontFamily: 'Syne, sans-serif', fontWeight: 800,
                fontSize: 'clamp(24px, 4vw, 36px)', letterSpacing: '-0.03em',
              }}>
                Your Cart
              </h1>
              <p style={{ color: 'var(--text3)', marginTop: 4, fontSize: 14 }}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </p>
            </div>
            <button
              onClick={clearCart}
              className="btn btn-ghost"
              style={{ color: 'var(--accent)', borderColor: 'var(--accent)', fontSize: 13 }}
            >
              🗑 Clear Cart
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr minmax(280px, 340px)',
          gap: 32,
          alignItems: 'start',
        }} className="cart-grid">
          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {cart.map((item, i) => (
              <div
                key={item.id}
                className="card animate-fade-in-up"
                style={{
                  animationDelay: `${i * 60}ms`,
                  padding: 16,
                  display: 'flex', gap: 16, alignItems: 'flex-start',
                }}
              >
                {/* Image */}
                <Link to={`/product/${item.id}`} style={{
                  flexShrink: 0,
                  width: 80, height: 80,
                  background: 'var(--surface2)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  overflow: 'hidden',
                }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ maxWidth: 64, maxHeight: 64, objectFit: 'contain' }}
                  />
                </Link>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link
                    to={`/product/${item.id}`}
                    style={{ textDecoration: 'none', color: 'var(--text)' }}
                  >
                    <h3 style={{
                      fontFamily: 'Syne, sans-serif', fontWeight: 600,
                      fontSize: 14, lineHeight: 1.4,
                    }}>
                      {truncate(item.title, 70)}
                    </h3>
                  </Link>
                  <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 13, color: 'var(--text3)' }}>
                      {formatPrice(item.price)} each
                    </span>
                    <span style={{
                      fontFamily: 'Syne, sans-serif', fontWeight: 700,
                      fontSize: 16, color: 'var(--accent)',
                    }}>
                      {formatPrice(item.price * item.qty)}
                    </span>
                  </div>
                </div>

                {/* Qty + Remove */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'var(--text3)', fontSize: 16, padding: 4,
                      transition: 'color 0.2s',
                      borderRadius: 4,
                    }}
                    onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.target.style.color = 'var(--text3)'}
                    title="Remove"
                  >✕</button>

                  <div style={{
                    display: 'flex', alignItems: 'center',
                    border: '1px solid var(--border)',
                    borderRadius: 8, overflow: 'hidden',
                    background: 'var(--surface2)',
                  }}>
                    <button
                      onClick={() => item.qty === 1 ? removeFromCart(item.id) : updateQty(item.id, item.qty - 1)}
                      style={{
                        width: 32, height: 32, background: 'none', border: 'none',
                        cursor: 'pointer', fontSize: 15, color: 'var(--text2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}
                    >−</button>
                    <span style={{
                      width: 32, textAlign: 'center',
                      fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14,
                      color: 'var(--text)',
                    }}>{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      style={{
                        width: 32, height: 32, background: 'none', border: 'none',
                        cursor: 'pointer', fontSize: 15, color: 'var(--text2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}
                    >+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div style={{ position: 'sticky', top: 84 }}>
            <div className="card animate-fade-in" style={{ padding: 24 }}>
              <h2 style={{
                fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18,
                marginBottom: 20, letterSpacing: '-0.02em',
              }}>
                Order Summary
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { label: `Subtotal (${totalItems} items)`, value: formatPrice(totalPrice) },
                  { label: 'Shipping', value: shipping === 0 ? 'FREE' : formatPrice(shipping), accent: shipping === 0 },
                  { label: 'Tax (8%)', value: formatPrice(tax) },
                ].map(row => (
                  <div key={row.label} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    fontSize: 14,
                  }}>
                    <span style={{ color: 'var(--text2)' }}>{row.label}</span>
                    <span style={{
                      fontWeight: 600,
                      color: row.accent ? 'var(--green)' : 'var(--text)',
                    }}>{row.value}</span>
                  </div>
                ))}

                {shipping > 0 && (
                  <div style={{
                    padding: '8px 12px',
                    background: 'var(--accent-bg)',
                    borderRadius: 8,
                    fontSize: 12,
                    color: 'var(--accent-text)',
                    fontWeight: 500,
                  }}>
                    💡 Add {formatPrice(50 - totalPrice)} more for free shipping
                  </div>
                )}

                <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16 }}>Total</span>
                  <span style={{
                    fontFamily: 'Syne, sans-serif', fontWeight: 800,
                    fontSize: 22, color: 'var(--accent)', letterSpacing: '-0.02em',
                  }}>{formatPrice(total)}</span>
                </div>
              </div>

              <button
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: 20, padding: '14px', fontSize: 15 }}
                onClick={() => alert('Checkout coming soon! 🚀')}
              >
                Proceed to Checkout →
              </button>

              <Link
                to="/"
                style={{
                  display: 'block', textAlign: 'center', marginTop: 12,
                  color: 'var(--text3)', fontSize: 13, textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--text)'}
                onMouseLeave={e => e.target.style.color = 'var(--text3)'}
              >
                ← Continue Shopping
              </Link>
            </div>

            {/* Trust badges */}
            <div style={{
              marginTop: 16,
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: 8,
            }}>
              {[
                { icon: '🔒', text: 'Secure Payment' },
                { icon: '↩️', text: 'Easy Returns' },
                { icon: '🚚', text: 'Fast Delivery' },
                { icon: '💬', text: '24/7 Support' },
              ].map(b => (
                <div key={b.text} style={{
                  padding: '10px 12px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  display: 'flex', alignItems: 'center', gap: 8,
                  fontSize: 12,
                  color: 'var(--text3)',
                  fontWeight: 500,
                }}>
                  <span>{b.icon}</span>
                  <span>{b.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cart-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
