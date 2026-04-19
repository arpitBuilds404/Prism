export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export const formatCategory = (cat) =>
  cat?.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || ''

export const truncate = (str, n = 60) =>
  str?.length > n ? str.slice(0, n).trim() + '…' : str

export const getStars = (rating) => {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  return { full, half, empty }
}

export const categoryEmoji = {
  "electronics": "⚡",
  "jewelery": "💎",
  "men's clothing": "👔",
  "women's clothing": "👗",
}

export function sortProducts(products, sortBy) {
  const arr = [...products]
  switch (sortBy) {
    case 'price-asc': return arr.sort((a, b) => a.price - b.price)
    case 'price-desc': return arr.sort((a, b) => b.price - a.price)
    case 'rating': return arr.sort((a, b) => b.rating.rate - a.rating.rate)
    case 'popular': return arr.sort((a, b) => b.rating.count - a.rating.count)
    case 'name': return arr.sort((a, b) => a.title.localeCompare(b.title))
    default: return arr
  }
}

export function filterProducts(products, { search, category }) {
  return products.filter(p => {
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase())
    const matchCategory = !category || p.category === category
    return matchSearch && matchCategory
  })
}
