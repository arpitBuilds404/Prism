import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)

const ACTIONS = {
  ADD: 'ADD',
  REMOVE: 'REMOVE',
  UPDATE_QTY: 'UPDATE_QTY',
  CLEAR: 'CLEAR',
}

function cartReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD: {
      const existing = state.find(i => i.id === action.payload.id)
      if (existing) {
        return state.map(i =>
          i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      return [...state, { ...action.payload, qty: 1 }]
    }
    case ACTIONS.REMOVE:
      return state.filter(i => i.id !== action.payload)
    case ACTIONS.UPDATE_QTY:
      return state.map(i =>
        i.id === action.payload.id ? { ...i, qty: Math.max(1, action.payload.qty) } : i
      )
    case ACTIONS.CLEAR:
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(
    cartReducer,
    [],
    () => {
      try {
        return JSON.parse(localStorage.getItem('prism_cart')) || []
      } catch { return [] }
    }
  )

  useEffect(() => {
    localStorage.setItem('prism_cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => dispatch({ type: ACTIONS.ADD, payload: product })
  const removeFromCart = (id) => dispatch({ type: ACTIONS.REMOVE, payload: id })
  const updateQty = (id, qty) => dispatch({ type: ACTIONS.UPDATE_QTY, payload: { id, qty } })
  const clearCart = () => dispatch({ type: ACTIONS.CLEAR })

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0)
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  const isInCart = (id) => cart.some(i => i.id === id)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, totalItems, totalPrice, isInCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be inside CartProvider')
  return ctx
}
