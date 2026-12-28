import { useEffect, useMemo, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import { productOrderUrl, generalInquiryUrl, buildWhatsAppUrl } from '../lib/whatsapp'
import { useCart } from '../context/CartContext'

export interface StoreProduct {
  id: string | number
  sku: string
  category: string
  name: string
  shortDescription: string
  price: number
  imageUrl?: string | null
  stockLabel: string
  inStock: boolean
  warranty?: string
  specs: Record<string, string>
  icon: 'laptop' | 'wifi' | 'cam' | 'power' | 'pc'
}

const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

const SAMPLE_PRODUCTS: StoreProduct[] = [
  {
    id: 'sample-1',
    sku: 'VJ-LAP-01',
    category: 'business',
    name: 'HP EliteBook 840 G5',
    shortDescription: 'Core i5 · 8GB RAM · 256GB SSD · Clean refurbished grade',
    price: 285000,
    stockLabel: 'In Stock',
    inStock: true,
    warranty: '3 months',
    icon: 'laptop',
    specs: {
      CPU: 'Intel Core i5 (8th Gen)',
      RAM: '8GB DDR4',
      Storage: '256GB NVMe SSD',
      Display: '14" Full HD IPS',
      Condition: 'Refurbished · Tested',
      Warranty: '3 Months',
    },
  },
  {
    id: 'sample-2',
    sku: 'VJ-NET-01',
    category: 'networking',
    name: 'TP-Link Archer AX5200',
    shortDescription: 'Wi-Fi 6 dual-band router for busy homes & small offices',
    price: 95000,
    stockLabel: 'In Stock',
    inStock: true,
    warranty: '12 months',
    icon: 'wifi',
    specs: {
      Standard: 'Wi-Fi 6 (802.11ax)',
      Bands: 'Dual-Band 2.4 / 5 GHz',
      Ports: 'Gigabit WAN + 4 LAN',
      Setup: 'Pre-configured on request',
      Condition: 'Brand New',
      Warranty: '12 Months',
    },
  },
  {
    id: 'sample-3',
    sku: 'VJ-SEC-01',
    category: 'security',
    name: 'Hikvision 4-Ch CCTV Kit',
    shortDescription: '4 cameras · 1TB DVR · Night vision · Neat install included',
    price: 180000,
    stockLabel: 'Install Incl.',
    inStock: true,
    warranty: '12 months',
    icon: 'cam',
    specs: {
      Cameras: '4× HD Night Vision',
      Storage: '1TB Surveillance Drive',
      Viewing: 'Mobile app remote view',
      Install: 'Included in Lagos',
      Warranty: '12 Months',
    },
  },
  {
    id: 'sample-4',
    sku: 'VJ-PWR-01',
    category: 'power',
    name: '1.5kVA Pure Sine Inverter + UPS',
    shortDescription: 'Backup power keeping routers, POS & laptops running smoothly',
    price: 265000,
    stockLabel: 'In Stock',
    inStock: true,
    warranty: '12 months',
    icon: 'power',
    specs: {
      Capacity: '1.5kVA / Pure Sine',
      IdealFor: 'Routers, POS & Laptops',
      Protection: 'Surge & AVR built-in',
      Install: 'Optional on-site',
      Warranty: '12 Months',
    },
  },
  {
    id: 'sample-5',
    sku: 'VJ-NET-02',
    category: 'networking',
    name: 'Ubiquiti UniFi U6 Lite AP',
    shortDescription: 'Ceiling-mount enterprise Wi-Fi 6 access point for offices',
    price: 165000,
    stockLabel: 'Low Stock',
    inStock: true,
    warranty: '12 months',
    icon: 'wifi',
    specs: {
      Standard: 'Wi-Fi 6 Dual-Band',
      Mount: 'Ceiling / Wall PoE',
      Management: 'UniFi Controller',
      IdealFor: 'Offices & studios',
      Warranty: '12 Months',
    },
  },
  {
    id: 'sample-6',
    sku: 'VJ-PC-01',
    category: 'workstation',
    name: 'Vijosh Workstation Starter',
    shortDescription: 'Core i5 · 16GB RAM · 512GB NVMe · 24h burn-in tested',
    price: 495000,
    stockLabel: 'Built to Order',
    inStock: true,
    warranty: '1-yr labor',
    icon: 'pc',
    specs: {
      CPU: 'Intel Core i5',
      RAM: '16GB DDR4',
      Storage: '512GB NVMe SSD',
      OS: 'Windows 11 Pro ready',
      Testing: '24h stress tested',
      Warranty: '1-Yr Build Labor',
    },
  },
]

const ICON_SVG: Record<StoreProduct['icon'], JSX.Element> = {
  laptop: (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#D4D4D8" strokeWidth="1.35">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M2 20h20" />
    </svg>
  ),
  wifi: (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#D4D4D8" strokeWidth="1.35">
      <path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" />
      <path d="M2 9a15 15 0 0 1 20 0" />
    </svg>
  ),
  cam: (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#D4D4D8" strokeWidth="1.35">
      <rect x="2" y="7" width="14" height="10" rx="2" />
      <path d="m16 11 6-3v8l-6-3" />
    </svg>
  ),
  power: (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#D4D4D8" strokeWidth="1.35">
      <rect x="6" y="7" width="12" height="13" rx="2" />
      <path d="M10 4h4v3h-4zM13 10l-3 4h4l-3 4" />
    </svg>
  ),
  pc: (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#D4D4D8" strokeWidth="1.35">
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <circle cx="12" cy="17" r="1" />
      <path d="M9 6h6M9 9h6" />
    </svg>
  ),
}

function mapCategoryIcon(category: string): StoreProduct['icon'] {
  if (category === 'networking') return 'wifi'
  if (category === 'security') return 'cam'
  if (category === 'power') return 'power'
  if (category === 'workstation' || category === 'gaming') return 'pc'
  return 'laptop'
}

export function StoreSection({
  id = 'store',
  kicker = '// ONLINE_STORE · QUICK_VIEW + CART',
  heading = 'Shop tested hardware.',
  subheading = 'Click any item for full specs, compare up to 2 side by side, or add straight to cart.',
}: {
  id?: string
  kicker?: string
  heading?: string
  subheading?: string
}) {
  const { addItem, showToast } = useCart()
  const [products, setProducts] = useState<StoreProduct[]>(SAMPLE_PRODUCTS)
  const [usingLive, setUsingLive] = useState(false)
  const [activeCat, setActiveCat] = useState('all')
  const [search, setSearch] = useState('')
  const [quickView, setQuickView] = useState<StoreProduct | null>(null)
  const [compareIds, setCompareIds] = useState<Array<string | number>>([])
  const [compareOpen, setCompareOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let active = true
    async function load() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })
      if (!active || error || !data || data.length === 0) return
      const mapped: StoreProduct[] = data.map((row: any) => ({
        id: row.id,
        sku: `VJ-${String(row.id).padStart(3, '0')}`,
        category: row.category || 'business',
        name: row.name,
        shortDescription: row.short_description || row.description || '',
        price: Number(row.price) || 0,
        imageUrl: row.image_url || null,
        stockLabel: row.in_stock === false ? 'Out of Stock' : row.badge || 'In Stock',
        inStock: row.in_stock !== false,
        warranty: row.specs?.Warranty || undefined,
        specs: row.specs || {},
        icon: mapCategoryIcon(row.category || ''),
      }))
      setProducts(mapped)
      setUsingLive(true)
    }
    load()
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickView(null)
        setCompareOpen(false)
      }
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault()
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        window.setTimeout(() => searchRef.current?.focus(), 250)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [id])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map(p => p.category)))
    return ['all', ...unique]
  }, [products])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter(p => {
      const catOk = activeCat === 'all' || p.category === activeCat
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [products, activeCat, search])

  const toggleCompare = (pid: string | number) => {
    setCompareIds(prev => {
      if (prev.includes(pid)) return prev.filter(x => x !== pid)
      if (prev.length >= 2) {
        showToast('Compare up to 2 items at a time')
        return prev
      }
      return [...prev, pid]
    })
  }

  const compareItems = compareIds
    .map(cid => products.find(p => p.id === cid))
    .filter(Boolean) as StoreProduct[]

  const compareKeys = useMemo(() => {
    if (compareItems.length < 2) return []
    return Array.from(new Set([...Object.keys(compareItems[0].specs), ...Object.keys(compareItems[1].specs)]))
  }, [compareItems])

  return (
    <section className="vj-band-b vj-sec" id={id}>
      <div className="vj-wrap">
        <div className="vj-sec-head">
          <div>
            <span className="vj-sec-k">
              {kicker} {usingLive ? '· LIVE DB' : '· SAMPLE CATALOG'}
            </span>
            <h2>{heading}</h2>
          </div>
          <p>{subheading}</p>
        </div>

        <div className="vj-store-controls">
          <div className="vj-cat-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                className={`vj-cat-tab ${activeCat === cat ? 'active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>
          <div className="vj-store-search">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref={searchRef}
              id="vj-store-search-input"
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search laptops, routers, UPS… (press /)"
              aria-label="Search store products"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: 42,
              border: '1px dashed var(--dark-line-2)',
              borderRadius: 6,
              color: '#A1A1AA',
            }}
          >
            No items match “{search}”.{' '}
            <a
              href={buildWhatsAppUrl(`Hi! Can you source: ${search}`)}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--mint)', fontWeight: 700 }}
            >
              Ask us to source it →
            </a>
          </div>
        ) : (
          <div className="vj-prod-grid">
            {filtered.map(p => (
              <article key={p.id} className="vj-prod">
                <div className="vj-prod-media" onClick={() => setQuickView(p)}>
                  <div className="vj-prod-meta-top">
                    <span className={`vj-tag-stock ${p.inStock ? '' : 'out'}`}>
                      <i />
                      {p.stockLabel}
                    </span>
                    <span className="vj-mono" style={{ color: '#A1A1AA', background: 'rgba(9,9,11,0.75)', padding: '2px 6px', borderRadius: 3 }}>
                      {p.sku}
                    </span>
                  </div>
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.name} loading="lazy" />
                  ) : (
                    <>
                      {ICON_SVG[p.icon]}
                      <span className="vj-mono" style={{ fontSize: 9.5, color: '#787885', textTransform: 'uppercase' }}>
                        Photo slot · 4:3
                      </span>
                    </>
                  )}
                  <span className="vj-qv-pill">Quick View</span>
                </div>

                <div className="vj-prod-body">
                  <h3 onClick={() => setQuickView(p)}>{p.name}</h3>
                  <p className="vj-prod-desc">{p.shortDescription}</p>
                  {p.warranty && (
                    <p className="vj-mono" style={{ fontSize: 10.5, color: '#787885', margin: '0 0 12px' }}>
                      Warranty: {p.warranty}
                    </p>
                  )}
                  <div className="vj-prod-foot">
                    <span className="vj-prod-price">{naira(p.price)}</span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-ghost-d btn-sm"
                        onClick={() => toggleCompare(p.id)}
                        title="Compare up to 2 items"
                      >
                        {compareIds.includes(p.id) ? '✓ Cmp' : 'Cmp'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ink btn-sm"
                        disabled={!p.inStock}
                        style={!p.inStock ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
                        onClick={() => addItem({ id: p.id, sku: p.sku, name: p.name, price: p.price })}
                      >
                        {p.inStock ? '+ Cart' : 'Sold'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="vj-store-roadmap">
          <span>
            <span className="vj-pill-soon">Future-Ready</span>
            <strong style={{ color: '#fff' }}>WhatsApp checkout works today.</strong> Pickup vs. Lagos delivery,
            order notes, and itemized cart sync straight into your Supabase store + Paystack / Flutterwave later.
          </span>
          <a
            className="btn btn-ink btn-sm"
            href={generalInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source Any Model →
          </a>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickView && (
        <div
          className="vj-overlay"
          onClick={e => {
            if (e.target === e.currentTarget) setQuickView(null)
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Product details"
        >
          <div className="vj-modal">
            <div className="vj-modal-head">
              <span className="vj-mono" style={{ fontSize: 11, color: '#787885' }}>
                {quickView.sku} · {quickView.stockLabel.toUpperCase()}
              </span>
              <button className="vj-x-btn" onClick={() => setQuickView(null)} aria-label="Close quick view">
                ×
              </button>
            </div>
            <div className="vj-modal-body">
              <div
                style={{
                  background: '#16161C',
                  borderRight: '1px solid var(--dark-line)',
                  minHeight: 260,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: 24,
                }}
              >
                {quickView.imageUrl ? (
                  <img src={quickView.imageUrl} alt={quickView.name} style={{ maxWidth: '100%', maxHeight: 280, borderRadius: 4, objectFit: 'cover' }} />
                ) : (
                  <>
                    {ICON_SVG[quickView.icon]}
                    <span className="vj-mono" style={{ fontSize: 10, color: '#787885', textTransform: 'uppercase' }}>
                      Product photo · 4:3
                    </span>
                  </>
                )}
              </div>
              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 24, color: '#fff' }}>
                  {quickView.name}
                </h3>
                <p style={{ margin: 0, fontSize: 13.5, color: '#A1A1AA' }}>{quickView.shortDescription}</p>
                {Object.keys(quickView.specs).length > 0 && (
                  <div style={{ borderTop: '1px solid var(--dark-line)' }}>
                    {Object.entries(quickView.specs).map(([k, v]) => (
                      <div key={k} className="vj-spec-r">
                        <span>{k}</span>
                        <strong>{v}</strong>
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4 }}>
                  <span className="vj-mono" style={{ fontSize: 11, color: '#787885', textTransform: 'uppercase' }}>
                    Price
                  </span>
                  <strong className="vj-mono" style={{ fontSize: 22, color: 'var(--mint)' }}>
                    {naira(quickView.price)}
                  </strong>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                  <button
                    type="button"
                    className="btn btn-ink"
                    style={{ flex: 1 }}
                    disabled={!quickView.inStock}
                    onClick={() => {
                      addItem({ id: quickView.id, sku: quickView.sku, name: quickView.name, price: quickView.price })
                      setQuickView(null)
                    }}
                  >
                    + Add to Cart
                  </button>
                  <a
                    className="btn btn-ghost-d"
                    href={productOrderUrl(quickView.name, quickView.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask on WA
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compare Bar */}
      {compareIds.length > 0 && (
        <div className="vj-cmp-bar">
          <span>{compareIds.length}/2 selected to compare</span>
          <button
            type="button"
            className="btn btn-mint btn-sm"
            disabled={compareIds.length < 2}
            onClick={() => setCompareOpen(true)}
            style={compareIds.length < 2 ? { opacity: 0.55 } : undefined}
          >
            Compare
          </button>
          <button type="button" className="btn btn-ghost-d btn-sm" onClick={() => setCompareIds([])}>
            Clear
          </button>
        </div>
      )}

      {/* Compare Modal */}
      {compareOpen && compareItems.length === 2 && (
        <div
          className="vj-overlay"
          onClick={e => {
            if (e.target === e.currentTarget) setCompareOpen(false)
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Compare products"
        >
          <div className="vj-modal">
            <div className="vj-modal-head">
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 18 }}>
                Side-by-Side Comparison
              </h3>
              <button className="vj-x-btn" onClick={() => setCompareOpen(false)} aria-label="Close comparison">
                ×
              </button>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <div className="vj-cmp-grid">
                <div className="vj-cmp-cell vj-mono" style={{ fontSize: 10.5, color: '#787885', textTransform: 'uppercase', background: '#121217' }}>Product</div>
                <div className="vj-cmp-cell" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, background: '#121217' }}>{compareItems[0].name}</div>
                <div className="vj-cmp-cell" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, background: '#121217' }}>{compareItems[1].name}</div>

                <div className="vj-cmp-cell vj-mono" style={{ fontSize: 10.5, color: '#787885', textTransform: 'uppercase', background: '#121217' }}>Price</div>
                <div className="vj-cmp-cell vj-mono" style={{ color: 'var(--mint)', fontWeight: 700 }}>{naira(compareItems[0].price)}</div>
                <div className="vj-cmp-cell vj-mono" style={{ color: 'var(--mint)', fontWeight: 700 }}>{naira(compareItems[1].price)}</div>

                <div className="vj-cmp-cell vj-mono" style={{ fontSize: 10.5, color: '#787885', textTransform: 'uppercase', background: '#121217' }}>Availability</div>
                <div className="vj-cmp-cell">{compareItems[0].stockLabel}</div>
                <div className="vj-cmp-cell">{compareItems[1].stockLabel}</div>

                {compareKeys.map(k => (
                  <>
                    <div key={`${k}-l`} className="vj-cmp-cell vj-mono" style={{ fontSize: 10.5, color: '#787885', textTransform: 'uppercase', background: '#121217' }}>{k}</div>
                    <div key={`${k}-a`} className="vj-cmp-cell">{compareItems[0].specs[k] || '—'}</div>
                    <div key={`${k}-b`} className="vj-cmp-cell">{compareItems[1].specs[k] || '—'}</div>
                  </>
                ))}

                <div className="vj-cmp-cell vj-mono" style={{ fontSize: 10.5, color: '#787885', textTransform: 'uppercase', background: '#121217' }}>Action</div>
                <div className="vj-cmp-cell">
                  <button
                    type="button"
                    className="btn btn-ink btn-sm"
                    onClick={() => {
                      addItem({ id: compareItems[0].id, sku: compareItems[0].sku, name: compareItems[0].name, price: compareItems[0].price })
                      setCompareOpen(false)
                    }}
                  >
                    + Cart
                  </button>
                </div>
                <div className="vj-cmp-cell">
                  <button
                    type="button"
                    className="btn btn-ink btn-sm"
                    onClick={() => {
                      addItem({ id: compareItems[1].id, sku: compareItems[1].sku, name: compareItems[1].name, price: compareItems[1].price })
                      setCompareOpen(false)
                    }}
                  >
                    + Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
