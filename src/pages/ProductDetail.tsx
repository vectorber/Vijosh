import { useParams, Link, useNavigate } from 'react-router-dom'
import products from '../data/products'
import { productOrderUrl, serviceInquiryUrl } from '../lib/whatsapp'

const categoryColors: Record<string, string> = {
  gaming: '#FDB94E', business: '#1657FF', workstation: '#20E3B2', budget: '#1657FF',
}

const WaIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
)

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === Number(id))

  if (!product) {
    return (
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem 1.5rem', textAlign: 'center' }}>
        <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", color: 'var(--text-primary)', fontSize: '3rem' }}>Product Not Found</h1>
        <button onClick={() => navigate('/products')} className="btn btn-primary" style={{ marginTop: '2rem' }}>
          Back to Store
        </button>
      </div>
    )
  }

  const color = categoryColors[product.category] || '#1657FF'

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2.5rem 1.5rem 5rem' }}>
      {/* Breadcrumb */}
      <Link
        to="/products"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
          color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif',
          fontWeight: 500, fontSize: '0.85rem', textDecoration: 'none',
          marginBottom: '2.5rem', transition: 'color 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Back to Store
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'start' }}>
        {/* Image */}
        <div className="glass-card" style={{ overflow: 'hidden', aspectRatio: '4/3', padding: 0, borderRadius: '16px' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
        </div>

        {/* Info */}
        <div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span style={{
              padding: '0.25rem 0.7rem', fontSize: '0.68rem',
              fontFamily: 'Inter, sans-serif', fontWeight: 600,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              color, border: `1px solid ${color}40`, background: `${color}12`, borderRadius: '4px',
            }}>{product.category}</span>
            {product.badge && <span className="badge badge-orange">{product.badge}</span>}
            {!product.inStock && <span className="badge" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderColor: 'rgba(239,68,68,0.25)' }}>Out of Stock</span>}
          </div>

          <h1 style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2rem,4vw,3.2rem)', color: 'var(--text-primary)',
            margin: '0 0 1rem', textTransform: 'uppercase', lineHeight: 0.95,
          }}>
            {product.name}
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '1.75rem' }}>
            {product.description}
          </p>

          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, fontSize: '2.2rem', color: 'var(--text-primary)', marginBottom: '2rem' }}>
            ₦{product.price.toLocaleString()}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
            <a href={productOrderUrl(product.name, product.price)} target="_blank" rel="noopener noreferrer"
              className="btn btn-whatsapp" style={{ justifyContent: 'center', fontSize: '0.95rem', padding: '0.85rem' }}>
              <WaIcon /> Order via WhatsApp
            </a>
            <a href={serviceInquiryUrl('custom PC build')} target="_blank" rel="noopener noreferrer"
              className="btn btn-secondary" style={{ justifyContent: 'center', fontSize: '0.875rem' }}>
              Ask About Custom Build
            </a>
          </div>

          {/* Specs */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{
              fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '0.72rem',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--accent)', margin: '0 0 1rem',
            }}>
              Specifications
            </h3>
            {Object.entries(product.specs).map(([key, val]) => (
              <div key={key} className="spec-row">
                <span className="spec-label">{key.toUpperCase()}</span>
                <span className="spec-value">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
