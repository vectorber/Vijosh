import { Link } from 'react-router-dom'
import products from '../data/products'
import services from '../data/services'
import { generalInquiryUrl, serviceInquiryUrl } from '../lib/whatsapp'

const WaIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
)

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
)

const serviceIcons: Record<string, JSX.Element> = {
  wrench: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  database: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,
  cpu: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><rect x="9" y="9" width="6" height="6"/><path d="M15 9h3l1-1V4l-1-1h-4l-1 1v3M9 9H6L5 8V4l1-1h4l1 1v3M15 15h3l1 1v4l-1 1h-4l-1-1v-3M9 15H6l-1 1v4l1 1h4l1-1v-3"/></svg>,
  wifi: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>,
  monitor: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  headset: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
}

const categoryColors: Record<string, string> = {
  gaming: '#f97316', business: '#06c2d6', workstation: '#8b5cf6', budget: '#22c55e',
}

const stats = [
  { number: '500+', label: 'Computers Sold' },
  { number: '1,200+', label: 'Repairs Done' },
  { number: '97%', label: 'Satisfaction' },
  { number: '8 Yrs', label: 'In Business' },
]

const trustPoints = [
  { title: 'Tested & Certified', body: 'Every machine goes through a 24-hour burn-in test before delivery.', color: 'var(--accent)' },
  { title: 'Local & Accountable', body: 'Walk in, talk to a real technician. No call centers, no ticket queues.', color: 'var(--orange)' },
  { title: 'Fair Pricing', body: 'Wholesale parts sourcing means better components at lower prices.', color: 'var(--purple)' },
  { title: 'WhatsApp Support', body: 'Message us directly. Real answers within the hour, every time.', color: '#25d366' },
]

export default function Home() {
  const featuredProducts = products.slice(0, 3)
  const featuredServices = services.slice(0, 6)

  return (
    <div>
      {/* ── HERO ── */}
      <section className="mesh-bg" style={{ position: 'relative', overflow: 'hidden', padding: '7rem 1.5rem 6rem', minHeight: '92vh', display: 'flex', alignItems: 'center' }}>
        <div className="grid-dots" style={{ opacity: 0.6 }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '760px' }}>
            <div className="section-eyebrow">Premium IT Consulting & Solutions</div>

            <h1 style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(3.5rem, 9vw, 7rem)',
              lineHeight: 0.92,
              color: 'var(--text-primary)',
              margin: '0 0 1.75rem',
              textTransform: 'uppercase',
              letterSpacing: '-0.01em',
            }}>
              Innovate.<br />
              <span className="gradient-text">Automate.</span><br />
              Elevate.
            </h1>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.75, margin: '0 0 2.5rem', maxWidth: '540px' }}>
              Nigeria's trusted tech partner for IT consulting, enterprise solutions, custom PC builds, and professional repairs. Built for homes and businesses that refuse to settle.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem', alignItems: 'center' }}>
              <Link to="/services" className="btn btn-primary">
                Explore Solutions <ArrowRight />
              </Link>
              <Link to="/products" className="btn btn-secondary">
                Visit Store
              </Link>
              <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WaIcon /> Get Consultation
              </a>
            </div>
          </div>

          {/* Stats bar */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '3rem',
            marginTop: '5rem', paddingTop: '3rem',
            borderTop: '1px solid var(--border)',
          }}>
            {stats.map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '2.4rem', color: 'var(--accent)', lineHeight: 1 }}>{s.number}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.3rem', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '5.5rem 1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="section-eyebrow">What We Do</div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(2rem,4vw,3rem)', textTransform: 'uppercase', color: 'var(--text-primary)' }}>
                Professional IT Services
              </h2>
            </div>
            <Link to="/services" className="btn btn-ghost" style={{ fontSize: '0.8rem' }}>
              All Services <ArrowRight />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {featuredServices.map(service => (
              <div key={service.id} className="glass-card" style={{ padding: '1.75rem' }}>
                <div style={{
                  width: 48, height: 48,
                  background: 'var(--accent-dim)',
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.25rem',
                }}>
                  {serviceIcons[service.icon]}
                </div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.6rem' }}>
                  {service.name}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.65, margin: '0 0 1.25rem' }}>
                  {service.shortDescription}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, fontSize: '0.875rem', color: 'var(--accent)' }}>
                    {service.price}
                  </span>
                  <a
                    href={serviceInquiryUrl(service.name)}
                    target="_blank" rel="noopener noreferrer"
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.78rem', color: 'var(--accent)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    Enquire <ArrowRight />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '5.5rem 1.5rem' }}>
        <div className="section-eyebrow" style={{ marginBottom: '0.75rem' }}>Our Advantage</div>
        <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(2rem,4vw,3rem)', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '3rem' }}>
          Why VIJOSH TECH CONSULTS?
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {trustPoints.map(item => (
            <div key={item.title} className="glass-card" style={{ padding: '1.75rem', borderLeft: `3px solid ${item.color}`, borderRadius: '0 12px 12px 0' }}>
              <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.6rem', textTransform: 'uppercase' }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7, margin: 0 }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED STORE ── */}
      <section style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '5.5rem 1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="section-eyebrow">Tech Store</div>
              <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(2rem,4vw,3rem)', textTransform: 'uppercase', color: 'var(--text-primary)' }}>
                Featured Computers
              </h2>
            </div>
            <Link to="/products" className="btn btn-ghost" style={{ fontSize: '0.8rem' }}>
              View All <ArrowRight />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
            {featuredProducts.map(product => (
              <Link key={product.id} to={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                <div className="surface-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ aspectRatio: '16/9', background: 'var(--bg-base)', overflow: 'hidden' }}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
                  </div>
                  <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span style={{
                        display: 'inline-block', padding: '0.2rem 0.6rem',
                        fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.65rem',
                        letterSpacing: '0.08em', textTransform: 'uppercase',
                        color: categoryColors[product.category] || 'var(--accent)',
                        border: `1px solid ${categoryColors[product.category] || 'var(--accent)'}40`,
                        background: `${categoryColors[product.category] || 'var(--accent)'}12`,
                        borderRadius: '4px',
                      }}>{product.category}</span>
                      {product.badge && <span className="badge badge-orange">{product.badge}</span>}
                    </div>
                    <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                      {product.name}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, margin: 0, flex: 1 }}>
                      {product.shortDescription}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                        ₦{product.price.toLocaleString()}
                      </span>
                      <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.78rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        Details <ArrowRight />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem 1.5rem' }}>
        <div className="glass-card" style={{
          padding: '3.5rem 2.5rem',
          background: 'linear-gradient(135deg, var(--accent-dim) 0%, transparent 60%)',
          display: 'flex', flexWrap: 'wrap', gap: '2rem',
          alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem,3vw,2.5rem)', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Not sure what you need?
            </h2>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.95rem' }}>
              Chat with us on WhatsApp — we'll find the right solution for your budget.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/services" className="btn btn-secondary">View Services</Link>
            <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WaIcon /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
