import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '40px 24px',
    }}>
      <div style={{ animation: 'fadeInUp 0.4s ease' }}>
        <div style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(80px, 15vw, 140px)',
          letterSpacing: '-0.05em',
          color: 'var(--border2)',
          lineHeight: 1,
        }}>404</div>
        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 700,
          fontSize: 24, marginTop: 8, letterSpacing: '-0.02em',
        }}>Page not found</h2>
        <p style={{ color: 'var(--text3)', marginTop: 8, fontSize: 15 }}>
          This page doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="btn btn-primary"
          style={{ marginTop: 24, textDecoration: 'none', display: 'inline-flex' }}
        >
          ← Back to Shop
        </Link>
      </div>
    </div>
  )
}
