export default function RefreshIndicator({ lastUpdated, refreshing, onRefresh }) {
  if (!lastUpdated) return null

  const timeStr = lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '8px 14px',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      fontSize: 12,
      color: 'var(--text3)',
    }}>
      <span style={{
        display: 'inline-block',
        width: 8, height: 8,
        borderRadius: '50%',
        background: refreshing ? 'var(--accent)' : 'var(--green)',
        animation: refreshing ? 'pulse 0.8s infinite' : 'none',
        flexShrink: 0,
      }} />
      <span>
        {refreshing ? 'Refreshing…' : `Updated ${timeStr}`}
      </span>
      <button
        onClick={onRefresh}
        disabled={refreshing}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--text3)', fontSize: 13, padding: '0 2px',
          opacity: refreshing ? 0.4 : 1,
          transition: 'all 0.2s',
          transform: refreshing ? 'rotate(360deg)' : 'none',
        }}
        title="Refresh now"
      >
        ↻
      </button>
    </div>
  )
}
