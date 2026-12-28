import { useEffect } from 'react'
import { useCart } from '../context/CartContext'

const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

export function CartDrawer() {
  const {
    items,
    isOpen,
    fulfillment,
    note,
    toast,
    subtotal,
    closeCart,
    changeQty,
    setFulfillment,
    setNote,
    checkoutUrl,
  } = useCart()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeCart()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  return (
    <>
      {isOpen && (
        <div
          className="vj-overlay drawer-mode"
          onClick={e => {
            if (e.target === e.currentTarget) closeCart()
          }}
          aria-modal="true"
          role="dialog"
          aria-label="Shopping cart"
        >
          <aside className="vj-drawer">
            <div className="vj-modal-head">
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 19, color: '#fff' }}>
                Your Cart
              </h3>
              <button className="vj-x-btn" onClick={closeCart} aria-label="Close cart">
                ×
              </button>
            </div>

            <div className="vj-drawer-items">
              {items.length === 0 ? (
                <div
                  style={{
                    padding: '36px 14px',
                    textAlign: 'center',
                    border: '1px dashed var(--dark-line-2)',
                    borderRadius: 6,
                    color: '#A1A1AA',
                    fontSize: 13.5,
                  }}
                >
                  Your cart is empty. Browse laptops, routers, UPS backup, CCTV kits, or custom PCs.
                </div>
              ) : (
                items.map(item => (
                  <div
                    key={item.id}
                    style={{
                      border: '1px solid var(--dark-line-2)',
                      background: '#09090B',
                      borderRadius: 6,
                      padding: '12px 14px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <div>
                      <strong style={{ display: 'block', fontSize: 14, fontFamily: 'var(--font-display)', color: '#fff' }}>
                        {item.name}
                      </strong>
                      <small style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--mint)' }}>
                        {naira(item.price)} each
                      </small>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <button
                        type="button"
                        onClick={() => changeQty(item.id, -1)}
                        aria-label="Decrease quantity"
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 3,
                          border: '1px solid var(--dark-line-2)',
                          background: 'var(--dark-3)',
                          color: '#fff',
                          cursor: 'pointer',
                          fontWeight: 700,
                        }}
                      >
                        −
                      </button>
                      <span className="vj-mono" style={{ fontSize: 12, minWidth: 18, textAlign: 'center' }}>
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQty(item.id, 1)}
                        aria-label="Increase quantity"
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 3,
                          border: '1px solid var(--dark-line-2)',
                          background: 'var(--dark-3)',
                          color: '#fff',
                          cursor: 'pointer',
                          fontWeight: 700,
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div
              style={{
                padding: '18px 22px',
                borderTop: '1px solid var(--dark-line)',
                background: '#09090B',
                display: 'grid',
                gap: 10,
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                {(['Lagos Delivery', 'Shop Pickup'] as const).map(mode => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFulfillment(mode)}
                    style={{
                      padding: 8,
                      borderRadius: 4,
                      border: `1px solid ${fulfillment === mode ? '#F4F4F5' : 'var(--dark-line-2)'}`,
                      background: fulfillment === mode ? '#F4F4F5' : 'var(--dark-2)',
                      color: fulfillment === mode ? '#09090B' : '#A1A1AA',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10.5,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Optional note (area, install request, etc.)"
                style={{
                  width: '100%',
                  height: 38,
                  padding: '0 10px',
                  borderRadius: 4,
                  border: '1px solid var(--dark-line-2)',
                  background: 'var(--dark-2)',
                  color: '#fff',
                  fontSize: 12.5,
                  outline: 'none',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="vj-mono" style={{ fontSize: 11, textTransform: 'uppercase', color: '#787885' }}>
                  Subtotal
                </span>
                <strong className="vj-mono" style={{ fontSize: 20, color: 'var(--mint)' }}>
                  {naira(subtotal)}
                </strong>
              </div>
              <a
                className="btn btn-mint"
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '100%' }}
              >
                Checkout via WhatsApp →
              </a>
              <div
                className="vj-mono"
                style={{ fontSize: 9.5, color: '#787885', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.05em' }}
              >
                Saved automatically · Paystack / Flutterwave ready
              </div>
            </div>
          </aside>
        </div>
      )}

      {toast && (
        <div className="vj-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  )
}
