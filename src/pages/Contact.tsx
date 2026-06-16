import { generalInquiryUrl } from '../lib/whatsapp'

export default function Contact() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem' }}>
      <div className="section-line" />
      <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,4rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '1rem 0' }}>Contact Us</h1>
      <p style={{ color: '#8aa2c0', lineHeight: 1.8, marginBottom: '2rem' }}>
        Have a question about products, services, or custom builds? Send us a message on WhatsApp and we'll respond quickly.
      </p>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <div style={{ background: '#0f1829', border: '1px solid #1a2d4a', borderRadius: '1rem', padding: '2rem' }}>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.4rem', color: '#dde5f5', marginBottom: '0.75rem' }}>WhatsApp</h2>
          <p style={{ color: '#8aa2c0', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            Chat directly with our team for quotes, support, or orders.
          </p>
          <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            Message Us on WhatsApp
          </a>
        </div>

        <div style={{ background: '#0f1829', border: '1px solid #1a2d4a', borderRadius: '1rem', padding: '2rem' }}>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.4rem', color: '#dde5f5', marginBottom: '0.75rem' }}>Business Hours</h2>
          <p style={{ color: '#8aa2c0', lineHeight: 1.7, margin: 0 }}>
            Monday – Saturday: 9:00 AM – 7:00 PM
            <br />
            Sunday: Closed
          </p>
        </div>
      </div>
    </div>
  )
}
