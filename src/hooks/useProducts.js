import { useState, useEffect, useCallback, useRef } from 'react'

const BASE_URL = 'https://fakestoreapi.com'
const REFRESH_INTERVAL = 45000 // 45 seconds

export function useProducts(refreshInterval = REFRESH_INTERVAL) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const mountedRef = useRef(true)

  const fetchProducts = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    else setLoading(true)
    setError(null)

    try {
      const [productsRes, categoriesRes] = await Promise.all([
        fetch(`${BASE_URL}/products`),
        fetch(`${BASE_URL}/products/categories`),
      ])

      if (!productsRes.ok || !categoriesRes.ok) throw new Error('Failed to fetch data')

      const [productsData, categoriesData] = await Promise.all([
        productsRes.json(),
        categoriesRes.json(),
      ])

      if (!mountedRef.current) return

      setProducts(productsData)
      setCategories(categoriesData)
      setLastUpdated(new Date())
    } catch (err) {
      if (mountedRef.current) {
        setError(err.message || 'Something went wrong')
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false)
        setRefreshing(false)
      }
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    fetchProducts()

    const interval = setInterval(() => {
      fetchProducts(true)
    }, refreshInterval)

    return () => {
      mountedRef.current = false
      clearInterval(interval)
    }
  }, [fetchProducts, refreshInterval])

  const refetch = () => fetchProducts(true)

  return { products, categories, loading, error, lastUpdated, refreshing, refetch }
}

export async function fetchProduct(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  if (!res.ok) throw new Error('Product not found')
  return res.json()
}
