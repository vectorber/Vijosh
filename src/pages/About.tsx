import { Link } from 'react-router-dom'
import { generalInquiryUrl } from '../lib/whatsapp'

export default function About() {
  return (
    <div>
      <section className="mesh-bg" style={{ padding: '5rem 1.5rem 4rem', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-decoration" style={{ opacity: 0.3 }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1, maxWidth: '700px' }}>
          <div className="section-line" />
          <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,5rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 1.5rem', lineHeight: 0.95 }}>About VIJOSH TECH CONSULTS</h1>
          <p style={{ color: '#8aa2c0', fontSize: '1.1rem', lineHeight: 1.8 }}>
            We started as a one-man workshop with a simple belief: everyone deserves reliable technology at a fair price. Today we're a growing team of certified technicians serving homes and businesses across Nigeria — but that belief hasn't changed.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem 1.5rem' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: '2rem', marginBottom: '5rem', padding: '3rem', background: '#0f1829', border: '1px solid #1a2d4a' }}>
          {[
            { number: '500+', label: 'Computers Sold' },
            { number: '1,200+', label: 'Repairs Completed' },
            { number: '97.3%', label: 'Satisfaction Rate' },
            { number: '8 Yrs', label: 'In Business' },
            { number: '50+', label: 'Business Clients' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '2.5rem', color: '#06c2d6', lineHeight: 1 }}>{stat.number}</div>
              <div style={{ color: '#5a7090', fontSize: '0.85rem', marginTop: '0.5rem', letterSpacing: '0.05em' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Story */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '4rem', marginBottom: '5rem' }}>
          <div>
            <div className="section-line" />
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '2.2rem', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 1.5rem' }}>Our Story</h2>
            <p style={{ color: '#8aa2c0', lineHeight: 1.8, marginBottom: '1rem' }}>
              VIJOSH TECH CONSULTS was founded with a mission to bring quality tech within reach of every Nigerian household and small business. We got tired of seeing people get ripped off with overpriced imported machines and substandard repairs.
            </p>
            <p style={{ color: '#8aa2c0', lineHeight: 1.8 }}>
              Every computer we sell is personally inspected and stress-tested. Every repair comes with a warranty. We treat your device like it's our own because we understand how much you depend on it.
            </p>
          </div>
          <div>
            <div className="section-line" />
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '2.2rem', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 1.5rem' }}>Our Values</h2>
            {[
              { title: 'Honesty', body: "We tell you exactly what's wrong and what it'll cost — no surprises." },
              { title: 'Quality', body: 'We only use reliable components and stand behind every job we do.' },
              { title: 'Speed', body: 'Most repairs same day. Most orders delivered within 48 hours.' },
              { title: 'Support', body: 'WhatsApp us anytime. Real answers, not automated replies.' },
            ].map(v => (
              <div key={v.title} style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ width: 3, background: '#06c2d6', flexShrink: 0, marginTop: '0.2rem' }} />
                <div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1rem', color: '#dde5f5', margin: '0 0 0.25rem', textTransform: 'uppercase' }}>{v.title}</h3>
                  <p style={{ color: '#5a7090', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ background: 'linear-gradient(135deg,#06c2d615,#0d1424)', border: '1px solid #1a2d4a', padding: '3rem 2rem', display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem,3vw,2.5rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 0.5rem' }}>Ready to work with us?</h2>
            <p style={{ color: '#5a7090', margin: 0 }}>Browse our computers or reach us on WhatsApp right now.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/products" className="btn-primary">Shop Computers</Link>
            <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  )
}
