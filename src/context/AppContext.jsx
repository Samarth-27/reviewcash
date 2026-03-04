import { createContext, useReducer, useCallback } from 'react'
import { SEED_PRODUCTS, SEED_USERS, SEED_ORDERS, SEED_REVIEWS, SEED_CASHBACKS } from '../data/seedData'

export const AppContext = createContext(null)

const initialState = {
  currentUser: null,
  users:       SEED_USERS,
  products:    SEED_PRODUCTS,
  orders:      SEED_ORDERS,
  reviews:     SEED_REVIEWS,
  cashbacks:   SEED_CASHBACKS,
  toast:       null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':         return { ...state, currentUser: action.payload }
    case 'LOGOUT':        return { ...state, currentUser: null }
    case 'REGISTER': {
      const user = { ...action.payload, id: 'u' + Date.now(), role: 'user', verified: true, wallet: 0, bank: {}, joined: new Date().toISOString().slice(0, 10) }
      return { ...state, users: [...state.users, user], currentUser: user }
    }
    case 'UPDATE_USER': {
      const users = state.users.map(u => u.id === action.payload.id ? action.payload : u)
      return { ...state, users, currentUser: action.payload }
    }
    case 'WITHDRAW': {
  const updated = { ...state.currentUser, wallet: state.currentUser.wallet - action.payload }
  return {
    ...state,
    currentUser: updated,
    users: state.users.map(u => u.id === updated.id ? updated : u)
  }
}
    case 'ADD_PRODUCT':     return { ...state, products: [action.payload, ...state.products] }
    case 'UPDATE_PRODUCT':  return { ...state, products: state.products.map(p => p.id === action.payload.id ? action.payload : p) }
    case 'DELETE_PRODUCT':  return { ...state, products: state.products.filter(p => p.id !== action.payload) }
    case 'ADD_ORDER':       return { ...state, orders: [action.payload, ...state.orders] }
    case 'UPDATE_ORDER':    return { ...state, orders: state.orders.map(o => o.id === action.payload.id ? action.payload : o) }
    case 'ADD_REVIEW':      return { ...state, reviews: [action.payload, ...state.reviews] }
    case 'UPDATE_REVIEW':   return { ...state, reviews: state.reviews.map(r => r.id === action.payload.id ? action.payload : r) }
    case 'ADD_CASHBACK':    return { ...state, cashbacks: [action.payload, ...state.cashbacks] }
    case 'UPDATE_CASHBACK': return { ...state, cashbacks: state.cashbacks.map(c => c.id === action.payload.id ? action.payload : c) }
    case 'SET_TOAST':       return { ...state, toast: action.payload }
    case 'CLEAR_TOAST':     return { ...state, toast: null }
    default:                return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const notify = useCallback((message, type = 'success') => {
    dispatch({ type: 'SET_TOAST', payload: { message, type } })
    setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 3500)
  }, [])

  return (
    <AppContext.Provider value={{ state, dispatch, notify }}>
      {children}
    </AppContext.Provider>
  )
}