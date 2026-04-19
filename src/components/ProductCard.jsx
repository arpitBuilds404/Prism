import { Link } from 'react-router-dom'
import { memo, useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatPrice, formatCategory, truncate, categoryEmoji } from '../utils/helpers'
import StarRating from './StarRating'

const ProductCard = memo(function ProductCard({ product, index = 0 }) {
  const { addToCart, isInCart } = useCart()
  const [added, setAdded] = useState(false)
  const inCart = isInCart(product.id)

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  const emoji = categoryEmoji[product.category] || '🏷'

  return (
    <div
      className="card animate-fade-in-up"
      style={{
        animationDelay: `${Math.min(index * 60, 500)}ms`,
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Image */}
        <div style={{
          position: 'relative',
          background: 'var(--surface2)',
          padding: '24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: 200,
          borderBottom: '1px solid var(--border)',
        }}>
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            style={{
              maxHeight: 160, maxWidth: '100%',
              objectFit: 'contain',
              transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
            }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          />
          {/* Category badge */}
          <span style={{
            position: 'absolute', top: 10, left: 10,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 6,
            padding: '3px 8px',
            fontSize: 11,
            fontFamily: 'Syne, sans-serif',
            fontWeight: 600,
            color: 'var(--text2)',
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            {emoji} {formatCategory(product.category)}
          </span>
        </div>

        {/* Content */}
        <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h3 style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 600, fontSize: 14,
            lineHeight: 1.4,
            color: 'var(--text)',
            flex: 1,
          }}>
            {truncate(product.title, 55)}
          </h3>
          <StarRating rating={product.rating?.rate} count={product.rating?.count} />
        </div>
      </Link>

      {/* Footer */}
      <div style={{
        padding: '0 16px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
      }}>
        <span style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 800, fontSize: 18,
          color: 'var(--accent)',
          letterSpacing: '-0.02em',
        }}>
          {formatPrice(product.price)}
        </span>
        <button
          onClick={handleAdd}
          className="btn btn-primary"
          style={{
            padding: '8px 14px',
            fontSize: 12,
            background: added ? 'var(--green)' : inCart ? 'var(--accent2)' : 'var(--accent)',
            minWidth: 90,
            justifyContent: 'center',
          }}
        >
          {added ? '✓ Added' : inCart ? '+ More' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
})

export default ProductCard
