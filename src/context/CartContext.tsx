import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { buildWhatsAppUrl } from '../lib/whatsapp'

export interface CartItem {
  id: string | number
  sku?: string
  name: string
  price: number
  qty: number
}

interface CartContextType {
  items: CartItem[]
  isOpen: boolean
  fulfillment: 'Lagos Delivery' | 'Shop Pickup'
  note: string
  toast: string | null
  totalCount: number
  subtotal: number
  openCart: () => void
  closeCart: () => void
  addItem: (item: Omit<CartItem, 'qty'>) => void
  changeQty: (id: string | number, delta: number) => void
  clearCart: () => void
  setFulfillment: (mode: 'Lagos Delivery' | 'Shop Pickup') => void
  setNote: (val: string) => void
  checkoutUrl: string
  showToast: (msg: string) => void
}

const STORAGE_KEY = 'vijosh_cart_v1'
const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })
  const [isOpen, setIsOpen] = useState(false)
  const [fulfillment, setFulfillment] = useState<'Lagos Delivery' | 'Shop Pickup'>('Lagos Delivery')
  const [note, setNote] = useState('')
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage quota errors
    }
  }, [items])

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(prev => (prev === msg ? null : prev)), 2200)
  }

  const addItem = (item: Omit<CartItem, 'qty'>) => {
    setItems(prev => {
      const existing = prev.find(x => x.id === item.id)
      if (existing) {
        return prev.map(x => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x))
      }
      return [...prev, { ...item, qty: 1 }]
    })
    showToast(`Added: ${item.name}`)
  }

  const changeQty = (id: string | number, delta: number) => {
    setItems(prev =>
      prev
        .map(x => (x.id === id ? { ...x, qty: x.qty + delta } : x))
        .filter(x => x.qty > 0)
    )
  }

  const clearCart = () => setItems([])

  const totalCount = items.reduce((s, i) => s + i.qty, 0)
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)

  const checkoutMessage = items.length
    ? `Hi Vijosh Tech! I'd like to order:\n${items
        .map(i => `• ${i.qty}× ${i.name} (₦${(i.price * i.qty).toLocaleString('en-NG')})`)
        .join('\n')}\n\nFulfillment: ${fulfillment}${note.trim() ? `\nNote: ${note.trim()}` : ''}\nSubtotal: ₦${subtotal.toLocaleString('en-NG')}\nPlease confirm availability.`
    : `Hi Vijosh Tech! I'd like to place an order from your store.`

  const checkoutUrl = buildWhatsAppUrl(checkoutMessage)

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        fulfillment,
        note,
        toast,
        totalCount,
        subtotal,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        changeQty,
        clearCart,
        setFulfillment,
        setNote,
        checkoutUrl,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
