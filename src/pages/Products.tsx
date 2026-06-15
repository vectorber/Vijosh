import { useState } from 'react'
import { Link } from 'react-router-dom'
import products from '../data/products'

type Category = 'all' | 'gaming' | 'business' | 'workstation' | 'budget'

const categoryColors: Record<string, string> = {
  gaming: '#f97316', business: '#06c2d6', workstation: '#8b5cf6', budget: '#22c55e',
}

const filters: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'business', label: 'Business' },
  { value: 'workstation', label: 'Workstation' },
  { value: 'budget', label: 'Budget' },
]

const ArrowRight = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
)

export default function Products() {
  const [active, setActive] = useState<Category>('all')

  const filtered = active === 'all' ? products : products.filter(p => p.category === active)

  return (
    <div>
      {/* Hero */}
      <section className="mesh-bg" style={{ padding: '5rem 1.5rem 4rem', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-dots" style={{ opacity: 0.4 }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div className="section-eyebrow">Tech Store</div>
          <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,5rem)', textTransform: 'uppercase', color: 'var(--text-primary)', margin: '0 0 1rem', lineHeight: 0.95 }}>
            Computers &<br /><span className="gradient-text">Hardware</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '480px', lineHeight: 1.7 }}>
            Every machine is tested, certified, and backed by our warranty. Gaming rigs, business laptops, workstations, and budget builds.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {filters.map(f => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              style={{
                fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.8rem',
                letterSpacing: '0.04em', textTransform: 'uppercase',
                padding: '0.5rem 1.1rem', borderRadius: '6px', cursor: 'pointer',
                border: `1px solid ${active === f.value ? 'var(--accent)' : 'var(--border)'}`,
                background: active === f.value ? 'var(--accent-dim)' : 'var(--bg-glass)',
                color: active === f.value ? 'var(--accent)' : 'var(--text-secondary)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.2s ease',
              }}
            >
              {f.label}
            </button>
          ))}
          <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center' }}>
            {filtered.length} product{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {filtered.map(product => (
            <Link key={product.id} to={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
              <div className="surface-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ aspectRatio: '16/9', background: 'var(--bg-base)', overflow: 'hidden' }}>
                  <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85, transition: 'transform 0.3s ease' }} />
                </div>
                <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{
                      padding: '0.2rem 0.6rem', fontSize: '0.65rem',
                      fontFamily: 'Inter, sans-serif', fontWeight: 600,
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                      color: categoryColors[product.category] || 'var(--accent)',
                      border: `1px solid ${categoryColors[product.category] || 'var(--accent)'}40`,
                      background: `${categoryColors[product.category] || 'var(--accent)'}12`,
                      borderRadius: '4px',
                    }}>{product.category}</span>
                    {product.badge && <span className="badge badge-orange">{product.badge}</span>}
                    {!product.inStock && <span className="badge" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderColor: 'rgba(239,68,68,0.25)' }}>Out of Stock</span>}
                  </div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>
                    {product.name}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, margin: 0, flex: 1 }}>
                    {product.shortDescription}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, fontSize: '1.15rem', color: 'var(--text-primary)' }}>
                      ₦{product.price.toLocaleString()}
                    </span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.78rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      View Details <ArrowRight />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
