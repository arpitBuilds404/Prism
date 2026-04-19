import { useState, useMemo, lazy, Suspense } from 'react'
import { useProducts } from '../hooks/useProducts'
import { useDebounce } from '../hooks/useDebounce'
import { filterProducts, sortProducts } from '../utils/helpers'
import FilterSort from '../components/FilterSort'
import SkeletonGrid from '../components/SkeletonGrid'
import RefreshIndicator from '../components/RefreshIndicator'

const ProductCard = lazy(() => import('../components/ProductCard'))

export default function Home() {
  const { products, categories, loading, error, lastUpdated, refreshing, refetch } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const debouncedSearch = useDebounce(search, 350)

  const filtered = useMemo(() => {
    const f = filterProducts(products, { search: debouncedSearch, category })
    return sortProducts(f, sortBy)
  }, [products, debouncedSearch, category, sortBy])

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero */}
      <div style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '48px 0 40px',
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '4px 12px',
                background: 'var(--accent-bg)',
                border: '1px solid var(--accent)',
                borderRadius: 100,
                marginBottom: 12,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
                <span style={{ fontSize: 11, fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Live Catalog
                </span>
              </div>
              <h1 style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(28px, 5vw, 48px)',
                letterSpacing: '-0.03em',
                color: 'var(--text)',
                lineHeight: 1.1,
              }}>
                Discover Products<br />
                <span style={{ color: 'var(--accent)' }}>Curated for You</span>
              </h1>
              <p style={{ color: 'var(--text3)', marginTop: 8, fontSize: 15 }}>
                {products.length} products across {categories.length} categories • Auto-refreshing every 45s
              </p>
            </div>
            <RefreshIndicator lastUpdated={lastUpdated} refreshing={refreshing} onRefresh={refetch} />
          </div>

          <FilterSort
            search={search}
            onSearch={setSearch}
            category={category}
            onCategory={setCategory}
            sortBy={sortBy}
            onSort={setSortBy}
            categories={categories}
            resultCount={filtered.length}
          />
        </div>
      </div>

      {/* Main content */}
      <div className="container" style={{ padding: '32px 24px' }}>
        {error && (
          <div style={{
            background: 'var(--accent-bg)',
            border: '1px solid var(--accent)',
            borderRadius: 12,
            padding: '16px 20px',
            marginBottom: 24,
            color: 'var(--accent)',
            display: 'flex', alignItems: 'center', gap: 12,
            animation: 'fadeIn 0.3s ease',
          }}>
            <span style={{ fontSize: 20 }}>⚠️</span>
            <div>
              <strong style={{ fontFamily: 'Syne, sans-serif', fontSize: 14 }}>Failed to load products</strong>
              <p style={{ fontSize: 13, opacity: 0.8, marginTop: 2 }}>{error} — <button onClick={refetch} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent)', textDecoration: 'underline', fontSize: 13 }}>Try again</button></p>
            </div>
          </div>
        )}

        {loading ? (
          <SkeletonGrid count={8} />
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
            <button
              className="btn btn-ghost"
              style={{ marginTop: 16 }}
              onClick={() => { setSearch(''); setCategory(''); setSortBy('default') }}
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <Suspense fallback={<SkeletonGrid count={filtered.length} />}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: 24,
            }}>
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </Suspense>
        )}
      </div>
    </div>
  )
}
