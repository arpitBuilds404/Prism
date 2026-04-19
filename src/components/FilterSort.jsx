import { memo } from 'react'
import { formatCategory, categoryEmoji } from '../utils/helpers'

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'name', label: 'Name A–Z' },
]

const FilterSort = memo(function FilterSort({
  search, onSearch,
  category, onCategory,
  sortBy, onSort,
  categories, resultCount,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Search + Sort row */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 280px', minWidth: 0 }}>
          <span style={{
            position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
            fontSize: 16, pointerEvents: 'none', opacity: 0.5,
          }}>🔍</span>
          <input
            type="search"
            value={search}
            onChange={e => onSearch(e.target.value)}
            placeholder="Search products…"
            style={{ paddingLeft: 40 }}
          />
        </div>

        {/* Sort */}
        <div style={{ position: 'relative', flex: '0 0 auto' }}>
          <select
            value={sortBy}
            onChange={e => onSort(e.target.value)}
            style={{ paddingRight: 36, minWidth: 160 }}
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <span style={{
            position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
            pointerEvents: 'none', fontSize: 12, color: 'var(--text3)',
          }}>▼</span>
        </div>
      </div>

      {/* Category chips */}
      <div style={{
        display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center'
      }}>
        <button
          className={`chip ${!category ? 'active' : ''}`}
          onClick={() => onCategory('')}
        >
          All Products
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            className={`chip ${category === cat ? 'active' : ''}`}
            onClick={() => onCategory(cat === category ? '' : cat)}
          >
            {categoryEmoji[cat] || '🏷'} {formatCategory(cat)}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--text3)', fontWeight: 500 }}>
          {resultCount} {resultCount === 1 ? 'result' : 'results'}
        </span>
      </div>
    </div>
  )
})

export default FilterSort
