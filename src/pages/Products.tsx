import { useState } from 'react'
import { Link } from 'react-router-dom'
import products from '../data/products'

const categoryColors: Record<string, string> = { gaming: '#f97316', business: '#06c2d6', workstation: '#a855f7', budget: '#22c55e' }
const categories = ['all', 'gaming', 'business', 'workstation', 'budget']

export default function Products() {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter)

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <div className="section-line" />
        <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.5rem,5vw,4rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 1rem' }}>Our Computers</h1>
        <p style={{ color: '#5a7090', fontSize: '1rem', maxWidth: '480px', lineHeight: 1.7 }}>Every machine is tested and ready to go. Order via WhatsApp for same-day assistance.</p>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.4rem 1rem', border: `1px solid ${filter === cat ? '#06c2d6' : '#1a2d4a'}`, background: filter === cat ? 'rgba(6,194,214,0.1)' : 'transparent', color: filter === cat ? '#06c2d6' : '#5a7090', cursor: 'pointer', transition: 'all 0.2s' }}>
            {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1.5rem' }}>
        {filtered.map(product => (
          <Link key={product.id} to={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
            <div className="product-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div style={{ aspectRatio: '16/9', background: '#0d1424', overflow: 'hidden' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
              </div>
              <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-block', padding: '0.2rem 0.6rem', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: categoryColors[product.category], border: `1px solid ${categoryColors[product.category]}40`, background: `${categoryColors[product.category]}12` }}>{product.category}</span>
                  {product.badge && <span className="badge badge-orange">{product.badge}</span>}
                </div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.25rem', color: '#dde5f5', margin: 0 }}>{product.name}</h3>
                <p style={{ color: '#5a7090', fontSize: '0.875rem', lineHeight: 1.6, margin: 0, flex: 1 }}>{product.shortDescription}</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {Object.entries(product.specs).slice(0, 3).map(([k, v]) => (
                    <span key={k} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', color: '#5a7090', background: '#0d1424', border: '1px solid #1a2d4a', padding: '0.2rem 0.5rem' }}>{v}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, fontSize: '1.35rem', color: '#dde5f5' }}>₦{product.price.toLocaleString()}</span>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', color: '#06c2d6', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    Details <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
