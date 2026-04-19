import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import { useState } from 'react'

export default function Navbar() {
  const { totalItems } = useCart()
  const { isDark, toggle } = useTheme()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--bg)',
      borderBottom: '1px solid var(--border)',
      backdropFilter: 'blur(12px)',
      transition: 'all 0.2s',
    }}>
      <div className="container" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64, gap: 24
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>✦</div>
          <span style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800, fontSize: 20,
            color: 'var(--text)',
            letterSpacing: '-0.02em',
          }}>PRISM</span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="desktop-nav">
          {[['/', 'Shop'], ['/cart', 'Cart']].map(([path, label]) => (
            <Link key={path} to={path} style={{
              textDecoration: 'none',
              padding: '6px 14px',
              borderRadius: 8,
              fontFamily: 'Syne, sans-serif',
              fontWeight: 600,
              fontSize: 14,
              color: isActive(path) ? 'var(--accent)' : 'var(--text2)',
              background: isActive(path) ? 'var(--accent-bg)' : 'transparent',
              transition: 'all 0.2s',
              position: 'relative',
            }}>
              {label}
              {label === 'Cart' && totalItems > 0 && (
                <span style={{
                  position: 'absolute', top: -2, right: -2,
                  width: 18, height: 18, borderRadius: '50%',
                  background: 'var(--accent)', color: '#fff',
                  fontSize: 10, fontFamily: 'Syne, sans-serif', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{totalItems > 9 ? '9+' : totalItems}</span>
              )}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Theme Toggle */}
          <button
            onClick={toggle}
            title={isDark ? 'Switch to light' : 'Switch to dark'}
            style={{
              width: 44, height: 24,
              borderRadius: 12,
              background: isDark ? 'var(--accent)' : 'var(--bg3)',
              border: '1px solid var(--border)',
              cursor: 'pointer',
              position: 'relative',
              transition: 'all 0.25s',
              padding: 0,
            }}
          >
            <div style={{
              position: 'absolute',
              top: 2, left: isDark ? 22 : 2,
              width: 18, height: 18,
              borderRadius: '50%',
              background: isDark ? '#fff' : 'var(--text)',
              transition: 'left 0.25s cubic-bezier(0.4,0,0.2,1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10,
            }}>
              {isDark ? '🌙' : '☀️'}
            </div>
          </button>

          {/* Cart icon mobile */}
          <Link to="/cart" style={{
            textDecoration: 'none', position: 'relative',
            width: 40, height: 40,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: 8,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            fontSize: 16,
            color: 'var(--text)',
            transition: 'all 0.2s',
          }} className="mobile-cart">
            🛍
            {totalItems > 0 && (
              <span style={{
                position: 'absolute', top: -4, right: -4,
                width: 18, height: 18, borderRadius: '50%',
                background: 'var(--accent)', color: '#fff',
                fontSize: 10, fontFamily: 'Syne, sans-serif', fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{totalItems > 9 ? '9+' : totalItems}</span>
            )}
          </Link>
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) { .mobile-cart { display: none !important; } }
        @media (max-width: 639px) { .desktop-nav { display: none !important; } }
      `}</style>
    </nav>
  )
}
