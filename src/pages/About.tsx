import { Link } from 'react-router-dom'
import { generalInquiryUrl } from '../lib/whatsapp'

const WaIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
)

const stats = [
  { number: '500+', label: 'Computers Sold', color: 'var(--accent)' },
  { number: '1,200+', label: 'Repairs Completed', color: '#8b5cf6' },
  { number: '97%', label: 'Satisfaction Rate', color: '#f97316' },
  { number: '8 Yrs', label: 'In Business', color: '#25d366' },
  { number: '50+', label: 'Business Clients', color: 'var(--accent)' },
]

const values = [
  { title: 'Honesty', body: "We tell you exactly what's wrong and what it'll cost — no surprises." },
  { title: 'Quality', body: 'We only use reliable components and stand behind every job we do.' },
  { title: 'Speed', body: 'Most repairs same day. Most orders delivered within 48 hours.' },
  { title: 'Support', body: 'WhatsApp us anytime. Real answers, not automated replies.' },
]

const industries = [
  { icon: '🏫', label: 'Education' },
  { icon: '🏢', label: 'SMEs' },
  { icon: '🏛️', label: 'Government' },
  { icon: '🏥', label: 'Healthcare' },
  { icon: '🏗️', label: 'Construction' },
  { icon: '🛒', label: 'Retail' },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="mesh-bg" style={{ padding: '5.5rem 1.5rem 4.5rem', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-dots" style={{ opacity: 0.4 }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1, maxWidth: '720px' }}>
          <div className="section-eyebrow">Our Story</div>
          <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,5rem)', textTransform: 'uppercase', color: 'var(--text-primary)', margin: '0 0 1.25rem', lineHeight: 0.95 }}>
            Built on Trust,<br /><span className="gradient-text">Driven by Tech</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.75, maxWidth: '580px' }}>
            We started as a one-man workshop with a simple belief: everyone deserves reliable technology at a fair price. Today we're a growing team of certified technicians serving homes and businesses across Nigeria — that belief hasn't changed.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem 1.5rem' }}>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem', marginBottom: '5rem' }}>
          {stats.map(s => (
            <div key={s.label} className="glass-card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: `3px solid ${s.color}` }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '2.4rem', color: s.color, lineHeight: 1 }}>{s.number}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '0.4rem', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Story + Values */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3.5rem', marginBottom: '5rem' }}>
          <div>
            <div className="section-eyebrow">Our Story</div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '2.2rem', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              Why We Started
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.95rem' }}>
              VIJOSH TECH CONSULTS was founded with a mission to bring quality tech within reach of every Nigerian household and small business. We got tired of seeing people get ripped off with overpriced imported machines and substandard repairs.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Every computer we sell is personally inspected and stress-tested. Every repair comes with a warranty. We treat your device like it's our own — because we understand how much you depend on it.
            </p>
          </div>

          <div>
            <div className="section-eyebrow">Our Values</div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '2.2rem', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              How We Work
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {values.map(v => (
                <div key={v.title} className="glass-card" style={{ padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 3, background: 'var(--accent)', flexShrink: 0, alignSelf: 'stretch', borderRadius: '2px' }} />
                  <div>
                    <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', margin: '0 0 0.3rem', textTransform: 'uppercase' }}>{v.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>{v.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Industries */}
        <div style={{ marginBottom: '5rem' }}>
          <div className="section-eyebrow">Industries We Serve</div>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem,3vw,2.5rem)', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '2rem' }}>
            Trusted Across Sectors
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {industries.map(i => (
              <div key={i.label} className="glass-card" style={{ padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem', borderRadius: '8px' }}>
                <span style={{ fontSize: '1.2rem' }}>{i.icon}</span>
                <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{i.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="glass-card" style={{
          padding: '3rem 2.5rem',
          background: 'linear-gradient(135deg, var(--accent-dim) 0%, transparent 60%)',
          display: 'flex', flexWrap: 'wrap', gap: '2rem',
          alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(1.6rem,3vw,2.2rem)', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              Ready to work with us?
            </h2>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>
              Browse our computers or reach us on WhatsApp right now.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/products" className="btn btn-secondary">Visit Store</Link>
            <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WaIcon /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
