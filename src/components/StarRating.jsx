import { getStars } from '../utils/helpers'

export default function StarRating({ rating, count, size = 'sm' }) {
  const { full, half, empty } = getStars(rating)
  const fontSize = size === 'lg' ? 16 : 12

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ display: 'flex', gap: 2 }}>
        {[...Array(full)].map((_, i) => (
          <span key={`f${i}`} style={{ fontSize, color: '#f59e0b' }}>★</span>
        ))}
        {half === 1 && <span style={{ fontSize, color: '#f59e0b', opacity: 0.6 }}>★</span>}
        {[...Array(empty)].map((_, i) => (
          <span key={`e${i}`} style={{ fontSize, color: 'var(--border2)' }}>★</span>
        ))}
      </div>
      <span style={{ fontSize: size === 'lg' ? 14 : 11, color: 'var(--text3)', fontWeight: 500 }}>
        {rating?.toFixed(1)}{count !== undefined && ` (${count})`}
      </span>
    </div>
  )
}
