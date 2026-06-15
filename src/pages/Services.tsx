import { generalInquiryUrl, serviceInquiryUrl } from '../lib/whatsapp'
import services from '../data/services'

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
)

const WaIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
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

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="mesh-bg" style={{ padding: '5rem 1.5rem 4rem', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-dots" style={{ opacity: 0.4 }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1, maxWidth: '700px' }}>
          <div className="section-eyebrow">Professional IT Services</div>
          <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,5rem)', textTransform: 'uppercase', color: 'var(--text-primary)', margin: '0 0 1.25rem', lineHeight: 0.95 }}>
            IT Solutions<br /><span className="gradient-text">Built for You</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.75, margin: '0 0 2rem', maxWidth: '540px' }}>
            From same-day repairs to enterprise network design — certified technicians, fair pricing, and no corporate runaround.
          </p>
          <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <WaIcon /> Request Consultation
          </a>
        </div>
      </section>

      {/* Services grid */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {services.map(service => (
            <div key={service.id} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
              {/* Icon + header */}
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                <div style={{
                  width: 52, height: 52, flexShrink: 0,
                  background: 'var(--accent-dim)',
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {serviceIcons[service.icon]}
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {service.name}
                  </h3>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, fontSize: '0.8rem', color: 'var(--accent)' }}>{service.price}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>· {service.duration}</span>
                  </div>
                </div>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7, margin: '0 0 1.5rem' }}>
                {service.shortDescription}
              </p>

              {/* Features */}
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.75rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1 }}>
                {service.features.map(f => (
                  <li key={f} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                    <span style={{ flexShrink: 0, marginTop: '2px' }}><CheckIcon /></span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={serviceInquiryUrl(service.name)}
                target="_blank" rel="noopener noreferrer"
                className="btn btn-ghost"
                style={{ justifyContent: 'center', fontSize: '0.85rem' }}
              >
                Enquire About This Service <ArrowRight />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem 5rem' }}>
        <div className="glass-card" style={{
          padding: '3rem 2.5rem',
          background: 'linear-gradient(135deg, var(--accent-dim) 0%, transparent 60%)',
          display: 'flex', flexWrap: 'wrap', gap: '2rem',
          alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(1.6rem,3vw,2.2rem)', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              Need something custom?
            </h2>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>
              Message us directly and we'll put together a quote for your specific needs.
            </p>
          </div>
          <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <WaIcon /> Get a Custom Quote
          </a>
        </div>
      </div>
    </div>
  )
}
