import { useState } from 'react'
import { generalInquiryUrl, serviceInquiryUrl } from '../lib/whatsapp'
import services from '../data/services'

const MAIL = 'mailto:Vijoshconsults@gmail.com'

const WaIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
)

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const categories = [
  { id: 'all', label: 'All', icon: <span>🛠️</span> },
  { id: 'repair', label: 'Repair', icon: <span>🔧</span> },
  { id: 'data-recovery', label: 'Recovery', icon: <span>💾</span> },
  { id: 'custom-build', label: 'Custom Build', icon: <span>🖥️</span> },
  { id: 'network', label: 'Network', icon: <span>📡</span> },
  { id: 'software', label: 'Software', icon: <span>💻</span> },
  { id: 'it-support', label: 'Support', icon: <span>🎧</span> },
]

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const serviceIcons: Record<string, JSX.Element> = {
  wrench: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  database: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,
  cpu: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><rect x="9" y="9" width="6" height="6"/><path d="M15 9h3l1-1V4l-1-1h-4l-1 1v3M9 9H6L5 8V4l1-1h4l1 1v3M15 15h3l1 1v4l-1 1h-4l-1-1v-3M9 15H6l-1 1v4l1 1h4l1-1v-3"/></svg>,
  wifi: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>,
  monitor: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  headset: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('default')

  let filtered = services.filter(service => {
    const matchCat = activeCategory === 'all' || service.id === activeCategory
    const matchSearch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  if (sortBy === 'name-asc') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))
  if (sortBy === 'name-desc') filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name))

  return (
    <div style={{ background: '#070b12', minHeight: '100vh' }}>
      <style>{`
        .store-btn {
          display: inline-flex; align-items: center; gap: 0.45rem;
          padding: 0.65rem 1.4rem; border-radius: 999px;
          font-family: 'Barlow Condensed', sans-serif; font-weight: 700;
          font-size: 0.88rem; letter-spacing: 0.05em; text-transform: uppercase;
          text-decoration: none; cursor: pointer; border: none;
          transition: all 0.25s ease;
        }
        .store-btn-cyan { background: linear-gradient(135deg,#06c2d6,#0891b2); color: white; box-shadow: 0 4px 20px rgba(6,194,214,0.3); }
        .store-btn-cyan:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(6,194,214,0.5); }
        .store-btn-wa { background: linear-gradient(135deg,#25d366,#128c5e); color: white; box-shadow: 0 4px 20px rgba(37,211,102,0.25); }
        .store-btn-wa:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(37,211,102,0.45); }
        .store-btn-mail { background: linear-gradient(135deg,#6366f1,#4f46e5); color: white; box-shadow: 0 4px 20px rgba(99,102,241,0.25); }
        .store-btn-mail:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(99,102,241,0.45); }
        .store-btn-ghost { background: transparent; color: #dde5f5; border: 1.5px solid #1a2d4a; }
        .store-btn-ghost:hover { border-color: #06c2d6; color: #06c2d6; transform: translateY(-2px); }
        .cat-btn {
          display: inline-flex; align-items: center; gap: 0.4rem;
          padding: 0.5rem 1.1rem; border-radius: 999px;
          font-family: 'Barlow Condensed', sans-serif; font-weight: 600;
          font-size: 0.8rem; letter-spacing: 0.06em; text-transform: uppercase;
          cursor: pointer; border: 1.5px solid #1a2d4a; background: transparent;
          color: #5a7090; transition: all 0.2s ease;
        }
        .cat-btn:hover { border-color: #06c2d640; color: #dde5f5; }
        .cat-btn.active { background: rgba(6,194,214,0.1); border-color: #06c2d6; color: #06c2d6; }
        .service-card {
          background: #0f1829; border: 1px solid #1a2d4a; border-radius: 16px;
          overflow: hidden; transition: all 0.3s ease; display: flex; flex-direction: column;
        }
        .service-card:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(0,0,0,0.5); border-color: #06c2d620; }
        .service-card:hover .card-icon { transform: scale(1.1); }
        .card-icon { transition: transform 0.3s ease; }
        .trust-badge {
          display: inline-flex; align-items: center; gap: 0.3rem;
          padding: 0.25rem 0.7rem; border-radius: 999px;
          font-family: 'Barlow Condensed', sans-serif; font-weight: 600;
          font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase;
        }
        .search-input {
          width: 100%; padding: 0.85rem 1.25rem 0.85rem 3rem;
          background: #0f1829; border: 1.5px solid #1a2d4a; border-radius: 999px;
          color: #dde5f5; font-size: 0.95rem; font-family: inherit; outline: none;
          transition: border-color 0.2s;
        }
        .search-input:focus { border-color: #06c2d6; }
        .search-input::placeholder { color: #3a5070; }
        .sort-select {
          padding: 0.65rem 1.2rem; background: #0f1829; border: 1.5px solid #1a2d4a;
          border-radius: 999px; color: #8aa2c0; font-family: inherit; font-size: 0.85rem;
          outline: none; cursor: pointer; transition: border-color 0.2s;
        }
        .sort-select:focus { border-color: #06c2d6; }
      `}</style>

      <section style={{ background: 'linear-gradient(135deg,#070b12 0%,#0d1424 60%,#0a0f1e 100%)', position: 'relative', overflow: 'hidden', padding: '5rem 1.5rem 4rem' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%,rgba(6,194,214,0.07) 0%,transparent 60%), radial-gradient(ellipse at 80% 20%,rgba(99,102,241,0.06) 0%,transparent 50%)' }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.3rem 1rem', background: 'rgba(6,194,214,0.08)', border: '1px solid rgba(6,194,214,0.2)', borderRadius: '999px', marginBottom: '1.5rem' }}>
              <div style={{ width: 7, height: 7, background: '#06c2d6', borderRadius: '50%' }} />
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06c2d6' }}>Premium ICT Services — Lagos</span>
            </div>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.2rem,5vw,4rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 1rem', lineHeight: 1 }}>
              Services Designed<br />
              <span style={{ background: 'linear-gradient(135deg,#06c2d6,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>For Your Business</span>
            </h1>
            <p style={{ color: '#8aa2c0', fontSize: '1rem', lineHeight: 1.8, margin: '0 0 2rem', maxWidth: '480px' }}>
              Browse our managed services, repair packages, systems setup, and consulting plans. Everything is packaged to make buying tech easy.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button onClick={() => document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth' })} className="store-btn store-btn-cyan">
                View Services
              </button>
              <a href={MAIL} className="store-btn store-btn-mail"><MailIcon /> Talk to Sales</a>
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg,#0f1829,#131f35)', border: '1px solid #1a2d4a', borderRadius: '20px', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg,#06c2d6,#6366f1)' }} />
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5a7090', marginBottom: '1.25rem' }}>Featured service packages</div>
            {[
              { name: 'Computer Repair', price: 'From ₦75,000', color: '#06c2d6' },
              { name: 'Data Recovery', price: 'From ₦150,000', color: '#f97316' },
              { name: 'Custom PC Build', price: 'From ₦200,000', color: '#22c55e' },
              { name: 'IT Consultation', price: '₦80,000/hour', color: '#a855f7' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: i < 3 ? '1px solid #1a2d4a' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.95rem', color: '#dde5f5' }}>{item.name}</span>
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem', color: item.color, fontWeight: 600, whiteSpace: 'nowrap' }}>{item.price}</span>
              </div>
            ))}
            <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.5rem' }}>
              <div style={{ flex: 1, padding: '0.6rem', background: 'rgba(6,194,214,0.08)', border: '1px solid rgba(6,194,214,0.15)', borderRadius: '10px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.1rem', color: '#06c2d6' }}>6</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.7rem', color: '#5a7090', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Services</div>
              </div>
              <div style={{ flex: 1, padding: '0.6rem', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)', borderRadius: '10px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.1rem', color: '#a855f7' }}>24hr</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.7rem', color: '#5a7090', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Response</div>
              </div>
              <div style={{ flex: 1, padding: '0.6rem', background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.15)', borderRadius: '10px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.1rem', color: '#22c55e' }}>100%</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.7rem', color: '#5a7090', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Custom</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: '#0d1424', borderTop: '1px solid #1a2d4a', borderBottom: '1px solid #1a2d4a' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.25rem 1.5rem', display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
          {[
            { icon: '🔒', label: 'Secure & Trusted' },
            { icon: '✅', label: 'Verified ICT Provider' },
            { icon: '⚡', label: 'Fast Delivery' },
            { icon: '💬', label: 'WhatsApp Support' },
            { icon: '🇳🇬', label: 'Lagos Based' },
          ].map(b => (
            <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.9rem' }}>{b.icon}</span>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#5a7090' }}>{b.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div id="services-grid" style={{ maxWidth: '1280px', margin: '0 auto', padding: '3rem 1.5rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
            <svg style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#3a5070' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input
              type="text"
              placeholder="Search services..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
            <option value="default">Sort: Default</option>
            <option value="name-asc">Name: A → Z</option>
            <option value="name-desc">Name: Z → A</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`cat-btn ${activeCategory === cat.id ? 'active' : ''}`}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3a5070', marginBottom: '1.5rem' }}>
          {filtered.length} service{filtered.length !== 1 ? 's' : ''} available
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: '1.25rem', marginBottom: '5rem' }}>
          {filtered.map(service => (
            <div key={service.id} className="service-card">
              <div style={{ height: '3px', background: 'linear-gradient(90deg,#06c2d6,transparent)' }} />
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div className="card-icon" style={{ width: 36, height: 36, display: 'grid', placeItems: 'center', color: '#06c2d6' }}>
                    {serviceIcons[service.icon] || <span>🔧</span>}
                  </div>
                  <span className="trust-badge" style={{ background: 'rgba(6,194,214,0.15)', color: '#06c2d6', border: '1px solid rgba(6,194,214,0.3)' }}>
                    {service.duration}
                  </span>
                </div>

                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.2rem', color: '#dde5f5', margin: '0 0 0.5rem', textTransform: 'uppercase', lineHeight: 1.1 }}>{service.name}</h3>
                  <p style={{ color: '#5a7090', fontSize: '0.85rem', lineHeight: 1.7, margin: 0 }}>{service.shortDescription}</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3a5070" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.78rem', color: '#3a5070', letterSpacing: '0.05em' }}>Delivery: {service.duration}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.3rem', color: '#dde5f5' }}>{service.price}</span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <a href={serviceInquiryUrl(service.name)} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-cyan" style={{ flex: 1, justifyContent: 'center', fontSize: '0.78rem', padding: '0.55rem 0.75rem' }}>
                    Book Service
                  </a>
                  <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-wa" style={{ flex: 1, justifyContent: 'center', fontSize: '0.78rem', padding: '0.55rem 0.75rem' }}>
                    <WaIcon /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <section style={{ borderRadius: '20px', overflow: 'hidden', background: 'linear-gradient(135deg,#0f1829,#0d1424)', border: '1px solid #1a2d4a', position: 'relative', marginBottom: '3rem' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%,rgba(6,194,214,0.07),transparent 60%), radial-gradient(ellipse at 80% 50%,rgba(99,102,241,0.07),transparent 60%)' }} />
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg,#06c2d6,#6366f1)' }} />
          <div style={{ position: 'relative', zIndex: 1, padding: '4rem 2rem', textAlign: 'center' }}>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2rem,4vw,3.5rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 0.75rem', lineHeight: 1 }}>
              Need a Custom ICT Solution?
            </h2>
            <p style={{ color: '#5a7090', margin: '0 auto 2.5rem', fontSize: '1rem', maxWidth: '500px', lineHeight: 1.8 }}>
              Tell us what your business needs and our team will recommend the right digital solution — built specifically for you.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={MAIL} className="store-btn store-btn-mail" style={{ fontSize: '0.95rem', padding: '0.85rem 2rem' }}>
                <MailIcon /> Request a Quote
              </a>
              <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-wa" style={{ fontSize: '0.95rem', padding: '0.85rem 2rem' }}>
                <WaIcon /> Talk to an Expert
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
  { id: 'all', label: 'All', icon: <span>🛠️</span> },
  { id: 'repair', label: 'Repair', icon: <span>🔧</span> },
  { id: 'data-recovery', label: 'Recovery', icon: <span>💾</span> },
  { id: 'custom-build', label: 'Custom Build', icon: <span>🖥️</span> },
  { id: 'network', label: 'Network', icon: <span>📡</span> },
  { id: 'software', label: 'Software', icon: <span>💻</span> },
  { id: 'it-support', label: 'Support', icon: <span>🎧</span> },
]

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const serviceIcons: Record<string, JSX.Element> = {
  wrench: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  database: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,
  cpu: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><rect x="9" y="9" width="6" height="6"/><path d="M15 9h3l1-1V4l-1-1h-4l-1 1v3M9 9H6L5 8V4l1-1h4l1 1v3M15 15h3l1 1v4l-1 1h-4l-1-1v-3M9 15H6l-1 1v4l1 1h4l1-1v-3"/></svg>,
  wifi: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>,
  monitor: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  headset: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
}
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('default')

<<<<<<< HEAD
  let filtered = services.filter(s => {
    const matchCat = activeCategory === 'all' || s.category === activeCategory
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => (a.price || 999999) - (b.price || 999999))
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => (b.price || 0) - (a.price || 0))
=======
  let filtered = services.filter(service => {
    const matchCat = activeCategory === 'all' || service.id === activeCategory
    const matchSearch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  if (sortBy === 'name-asc') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))
  if (sortBy === 'name-desc') filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name))
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)

  return (
    <div style={{ background: '#070b12', minHeight: '100vh' }}>
      <style>{`
        .store-btn {
          display: inline-flex; align-items: center; gap: 0.45rem;
          padding: 0.65rem 1.4rem; border-radius: 999px;
          font-family: 'Barlow Condensed', sans-serif; font-weight: 700;
          font-size: 0.88rem; letter-spacing: 0.05em; text-transform: uppercase;
          text-decoration: none; cursor: pointer; border: none;
          transition: all 0.25s ease;
        }
        .store-btn-cyan { background: linear-gradient(135deg,#06c2d6,#0891b2); color: white; box-shadow: 0 4px 20px rgba(6,194,214,0.3); }
        .store-btn-cyan:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(6,194,214,0.5); }
        .store-btn-wa { background: linear-gradient(135deg,#25d366,#128c5e); color: white; box-shadow: 0 4px 20px rgba(37,211,102,0.25); }
        .store-btn-wa:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(37,211,102,0.45); }
        .store-btn-mail { background: linear-gradient(135deg,#6366f1,#4f46e5); color: white; box-shadow: 0 4px 20px rgba(99,102,241,0.25); }
        .store-btn-mail:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(99,102,241,0.45); }
        .store-btn-ghost { background: transparent; color: #dde5f5; border: 1.5px solid #1a2d4a; }
        .store-btn-ghost:hover { border-color: #06c2d6; color: #06c2d6; transform: translateY(-2px); }
        .cat-btn {
          display: inline-flex; align-items: center; gap: 0.4rem;
          padding: 0.5rem 1.1rem; border-radius: 999px;
          font-family: 'Barlow Condensed', sans-serif; font-weight: 600;
          font-size: 0.8rem; letter-spacing: 0.06em; text-transform: uppercase;
          cursor: pointer; border: 1.5px solid #1a2d4a; background: transparent;
          color: #5a7090; transition: all 0.2s ease;
        }
        .cat-btn:hover { border-color: #06c2d640; color: #dde5f5; }
        .cat-btn.active { background: rgba(6,194,214,0.1); border-color: #06c2d6; color: #06c2d6; }
        .service-card {
          background: #0f1829; border: 1px solid #1a2d4a; border-radius: 16px;
          overflow: hidden; transition: all 0.3s ease; display: flex; flex-direction: column;
        }
        .service-card:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(0,0,0,0.5); border-color: #06c2d620; }
        .service-card:hover .card-icon { transform: scale(1.1); }
        .card-icon { transition: transform 0.3s ease; }
        .trust-badge {
          display: inline-flex; align-items: center; gap: 0.3rem;
          padding: 0.25rem 0.7rem; border-radius: 999px;
          font-family: 'Barlow Condensed', sans-serif; font-weight: 600;
          font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase;
        }
        .search-input {
          width: 100%; padding: 0.85rem 1.25rem 0.85rem 3rem;
          background: #0f1829; border: 1.5px solid #1a2d4a; border-radius: 999px;
          color: #dde5f5; font-size: 0.95rem; font-family: inherit; outline: none;
          transition: border-color 0.2s;
        }
        .search-input:focus { border-color: #06c2d6; }
        .search-input::placeholder { color: #3a5070; }
        .sort-select {
          padding: 0.65rem 1.2rem; background: #0f1829; border: 1.5px solid #1a2d4a;
          border-radius: 999px; color: #8aa2c0; font-family: inherit; font-size: 0.85rem;
          outline: none; cursor: pointer; transition: border-color 0.2s;
        }
        .sort-select:focus { border-color: #06c2d6; }
      `}</style>

<<<<<<< HEAD
      {/* HERO */}
=======
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)
      <section style={{ background: 'linear-gradient(135deg,#070b12 0%,#0d1424 60%,#0a0f1e 100%)', position: 'relative', overflow: 'hidden', padding: '5rem 1.5rem 4rem' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%,rgba(6,194,214,0.07) 0%,transparent 60%), radial-gradient(ellipse at 80% 20%,rgba(99,102,241,0.06) 0%,transparent 50%)' }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.3rem 1rem', background: 'rgba(6,194,214,0.08)', border: '1px solid rgba(6,194,214,0.2)', borderRadius: '999px', marginBottom: '1.5rem' }}>
              <div style={{ width: 7, height: 7, background: '#06c2d6', borderRadius: '50%' }} />
<<<<<<< HEAD
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06c2d6' }}>Professional IT Services — Lagos</span>
            </div>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.2rem,5vw,4rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 1rem', lineHeight: 1 }}>
              Expert Tech Services<br />
              <span style={{ background: 'linear-gradient(135deg,#06c2d6,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Delivered Fast</span>
            </h1>
            <p style={{ color: '#8aa2c0', fontSize: '1rem', lineHeight: 1.8, margin: '0 0 2rem', maxWidth: '480px' }}>
              From same-day repairs to full IT infrastructure setup — certified technicians, fair pricing, and no corporate runaround.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button onClick={() => document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth' })} className="store-btn store-btn-cyan">
                Browse Services
              </button>
              <a href={MAIL} className="store-btn store-btn-mail"><MailIcon /> Request Custom Service</a>
            </div>
          </div>

          {/* Stats preview card */}
          <div style={{ background: 'linear-gradient(135deg,#0f1829,#131f35)', border: '1px solid #1a2d4a', borderRadius: '20px', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg,#06c2d6,#6366f1)' }} />
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5a7090', marginBottom: '1.25rem' }}>Most Requested</div>
            {[
              { name: 'Laptop & Desktop Repair', price: 'From ₦15,000', color: '#06c2d6' },
              { name: 'Monthly IT Support Plan', price: '₦45,000/mo', color: '#a855f7' },
              { name: 'Office Network Setup', price: 'Get Quote', color: '#22c55e' },
              { name: 'CCTV Installation', price: 'From ₦180,000', color: '#f97316' },
=======
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06c2d6' }}>Premium ICT Services — Lagos</span>
            </div>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.2rem,5vw,4rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 1rem', lineHeight: 1 }}>
              Services Designed<br />
              <span style={{ background: 'linear-gradient(135deg,#06c2d6,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>For Your Business</span>
            </h1>
            <p style={{ color: '#8aa2c0', fontSize: '1rem', lineHeight: 1.8, margin: '0 0 2rem', maxWidth: '480px' }}>
              Browse our managed services, repair packages, systems setup, and consulting plans. Everything is packaged to make buying tech easy.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button onClick={() => document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth' })} className="store-btn store-btn-cyan">
                View Services
              </button>
              <a href={MAIL} className="store-btn store-btn-mail"><MailIcon /> Talk to Sales</a>
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg,#0f1829,#131f35)', border: '1px solid #1a2d4a', borderRadius: '20px', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg,#06c2d6,#6366f1)' }} />
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5a7090', marginBottom: '1.25rem' }}>Featured service packages</div>
            {[
              { name: 'Computer Repair', price: 'From ₦75,000', color: '#06c2d6' },
              { name: 'Data Recovery', price: 'From ₦150,000', color: '#f97316' },
              { name: 'Custom PC Build', price: 'From ₦200,000', color: '#22c55e' },
              { name: 'IT Consultation', price: '₦80,000/hour', color: '#a855f7' },
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: i < 3 ? '1px solid #1a2d4a' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.95rem', color: '#dde5f5' }}>{item.name}</span>
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem', color: item.color, fontWeight: 600, whiteSpace: 'nowrap' }}>{item.price}</span>
              </div>
            ))}
            <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.5rem' }}>
<<<<<<< HEAD
              {[
                { val: '1,200+', label: 'Repairs', color: '#06c2d6', bg: 'rgba(6,194,214,0.08)', border: 'rgba(6,194,214,0.15)' },
                { val: '24hr', label: 'Response', color: '#a855f7', bg: 'rgba(168,85,247,0.08)', border: 'rgba(168,85,247,0.15)' },
                { val: '97%', label: 'Satisfaction', color: '#22c55e', bg: 'rgba(34,197,94,0.08)', border: 'rgba(34,197,94,0.15)' },
              ].map(s => (
                <div key={s.label} style={{ flex: 1, padding: '0.6rem', background: s.bg, border: `1px solid ${s.border}`, borderRadius: '10px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.1rem', color: s.color }}>{s.val}</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.7rem', color: '#5a7090', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.label}</div>
                </div>
              ))}
=======
              <div style={{ flex: 1, padding: '0.6rem', background: 'rgba(6,194,214,0.08)', border: '1px solid rgba(6,194,214,0.15)', borderRadius: '10px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.1rem', color: '#06c2d6' }}>6</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.7rem', color: '#5a7090', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Services</div>
              </div>
              <div style={{ flex: 1, padding: '0.6rem', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)', borderRadius: '10px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.1rem', color: '#a855f7' }}>24hr</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.7rem', color: '#5a7090', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Response</div>
              </div>
              <div style={{ flex: 1, padding: '0.6rem', background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.15)', borderRadius: '10px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.1rem', color: '#22c55e' }}>100%</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.7rem', color: '#5a7090', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Custom</div>
              </div>
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)
            </div>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* TRUST BAR */}
      <div style={{ background: '#0d1424', borderTop: '1px solid #1a2d4a', borderBottom: '1px solid #1a2d4a' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.25rem 1.5rem', display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
          {[
            { icon: '🔧', label: 'Certified Technicians' },
            { icon: '✅', label: 'Warranty on All Repairs' },
            { icon: '⚡', label: 'Same-Day Service' },
=======
      <div style={{ background: '#0d1424', borderTop: '1px solid #1a2d4a', borderBottom: '1px solid #1a2d4a' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.25rem 1.5rem', display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
          {[
            { icon: '🔒', label: 'Secure & Trusted' },
            { icon: '✅', label: 'Verified ICT Provider' },
            { icon: '⚡', label: 'Fast Delivery' },
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)
            { icon: '💬', label: 'WhatsApp Support' },
            { icon: '🇳🇬', label: 'Lagos Based' },
          ].map(b => (
            <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.9rem' }}>{b.icon}</span>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#5a7090' }}>{b.label}</span>
            </div>
          ))}
        </div>
      </div>

<<<<<<< HEAD
      {/* SEARCH + FILTER */}
=======
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)
      <div id="services-grid" style={{ maxWidth: '1280px', margin: '0 auto', padding: '3rem 1.5rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
            <svg style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#3a5070' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input
              type="text"
              placeholder="Search services..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
            <option value="default">Sort: Default</option>
<<<<<<< HEAD
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* Category pills */}
=======
            <option value="name-asc">Name: A → Z</option>
            <option value="name-desc">Name: Z → A</option>
          </select>
        </div>

>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`cat-btn ${activeCategory === cat.id ? 'active' : ''}`}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

<<<<<<< HEAD
        {/* Count */}
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3a5070', marginBottom: '1.5rem' }}>
          {filtered.length} service{filtered.length !== 1 ? 's' : ''} found
        </div>

        {/* GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: '1.25rem', marginBottom: '5rem' }}>
          {filtered.map(service => (
            <div key={service.id} className="service-card">
              <div style={{ height: '3px', background: `linear-gradient(90deg,${service.color},transparent)` }} />
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div className="card-icon">{service.icon}</div>
                  <span className="trust-badge" style={{ background: `${service.badgeColor}15`, color: service.badgeColor, border: `1px solid ${service.badgeColor}30` }}>
                    {service.badge}
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.2rem', color: '#dde5f5', margin: '0 0 0.5rem', textTransform: 'uppercase', lineHeight: 1.1 }}>{service.name}</h3>
                  <p style={{ color: '#5a7090', fontSize: '0.85rem', lineHeight: 1.7, margin: 0 }}>{service.description}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3a5070" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.78rem', color: '#3a5070', letterSpacing: '0.05em' }}>Turnaround: {service.duration}</span>
                </div>
                <div>
                  {service.price
                    ? <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.3rem', color: '#dde5f5' }}>₦{service.price.toLocaleString()}</span>
                    : <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1rem', color: '#06c2d6', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Request Quote</span>
                  }
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {service.type === 'quote' ? (
                    <>
                      <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-wa" style={{ flex: 1, justifyContent: 'center', fontSize: '0.78rem', padding: '0.55rem 0.75rem' }}>
                        <WaIcon /> WhatsApp
                      </a>
                      <a href={MAIL} className="store-btn store-btn-mail" style={{ flex: 1, justifyContent: 'center', fontSize: '0.78rem', padding: '0.55rem 0.75rem' }}>
                        <MailIcon /> Email
                      </a>
                    </>
                  ) : (
                    <>
                      <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-cyan" style={{ flex: 1, justifyContent: 'center', fontSize: '0.78rem', padding: '0.55rem 0.75rem' }}>
                        Book Now
                      </a>
                      <a href={MAIL} className="store-btn store-btn-ghost" style={{ justifyContent: 'center', fontSize: '0.78rem', padding: '0.55rem 0.9rem' }}>
                        <MailIcon />
                      </a>
                    </>
                  )}
=======
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3a5070', marginBottom: '1.5rem' }}>
          {filtered.length} service{filtered.length !== 1 ? 's' : ''} available
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: '1.25rem', marginBottom: '5rem' }}>
          {filtered.map(service => (
            <div key={service.id} className="service-card">
              <div style={{ height: '3px', background: 'linear-gradient(90deg,#06c2d6,transparent)' }} />
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div className="card-icon" style={{ width: 36, height: 36, display: 'grid', placeItems: 'center', color: '#06c2d6' }}>
                    {serviceIcons[service.icon] || <span>🔧</span>}
                  </div>
                  <span className="trust-badge" style={{ background: 'rgba(6,194,214,0.15)', color: '#06c2d6', border: '1px solid rgba(6,194,214,0.3)' }}>
                    {service.duration}
                  </span>
                </div>

                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.2rem', color: '#dde5f5', margin: '0 0 0.5rem', textTransform: 'uppercase', lineHeight: 1.1 }}>{service.name}</h3>
                  <p style={{ color: '#5a7090', fontSize: '0.85rem', lineHeight: 1.7, margin: 0 }}>{service.shortDescription}</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3a5070" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '0.78rem', color: '#3a5070', letterSpacing: '0.05em' }}>Delivery: {service.duration}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.3rem', color: '#dde5f5' }}>{service.price}</span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <a href={serviceInquiryUrl(service.name)} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-cyan" style={{ flex: 1, justifyContent: 'center', fontSize: '0.78rem', padding: '0.55rem 0.75rem' }}>
                    Book Service
                  </a>
                  <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-wa" style={{ flex: 1, justifyContent: 'center', fontSize: '0.78rem', padding: '0.55rem 0.75rem' }}>
                    <WaIcon /> WhatsApp
                  </a>
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)
                </div>
              </div>
            </div>
          ))}
        </div>

<<<<<<< HEAD
        {/* CTA */}
=======
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)
        <section style={{ borderRadius: '20px', overflow: 'hidden', background: 'linear-gradient(135deg,#0f1829,#0d1424)', border: '1px solid #1a2d4a', position: 'relative', marginBottom: '3rem' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%,rgba(6,194,214,0.07),transparent 60%), radial-gradient(ellipse at 80% 50%,rgba(99,102,241,0.07),transparent 60%)' }} />
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg,#06c2d6,#6366f1)' }} />
          <div style={{ position: 'relative', zIndex: 1, padding: '4rem 2rem', textAlign: 'center' }}>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2rem,4vw,3.5rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 0.75rem', lineHeight: 1 }}>
<<<<<<< HEAD
              Need a Custom IT Solution?
            </h2>
            <p style={{ color: '#5a7090', margin: '0 auto 2.5rem', fontSize: '1rem', maxWidth: '500px', lineHeight: 1.8 }}>
              Tell us what your business needs and our team will recommend the right solution — built specifically for you.
=======
              Need a Custom ICT Solution?
            </h2>
            <p style={{ color: '#5a7090', margin: '0 auto 2.5rem', fontSize: '1rem', maxWidth: '500px', lineHeight: 1.8 }}>
              Tell us what your business needs and our team will recommend the right digital solution — built specifically for you.
>>>>>>> 1f7abe6 (Fix duplicate inline styles in About and Home)
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={MAIL} className="store-btn store-btn-mail" style={{ fontSize: '0.95rem', padding: '0.85rem 2rem' }}>
                <MailIcon /> Request a Quote
              </a>
              <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-wa" style={{ fontSize: '0.95rem', padding: '0.85rem 2rem' }}>
                <WaIcon /> Talk to an Expert
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
