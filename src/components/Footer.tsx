import { Link } from 'react-router-dom'
import { generalInquiryUrl } from '../lib/whatsapp'

const WaPath = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"

export function Footer() {
  return (
    <footer style={{ background: '#0d1424', borderTop: '1px solid #1a2d4a', marginTop: '6rem' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

          {/* Brand */}
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.5rem', letterSpacing: '0.05em', color: '#dde5f5', marginBottom: '0.25rem' }}>
              VIJOSH TECH<span style={{ color: '#06c2d6' }}> CONSULTS</span>
            </div>
            <p style={{ color: '#5a7090', fontSize: '0.9rem', lineHeight: 1.7, margin: '1rem 0' }}>
              Your trusted local source for quality computers and professional IT services. Built to last, priced fairly.
            </p>
            <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#25d366', fontSize: '0.85rem', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, textDecoration: 'none' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#25d366"><path d={WaPath} /></svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#06c2d6', marginBottom: '1.25rem' }}>Products</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Gaming PCs', 'Business Laptops', 'Workstations', 'Budget PCs', 'Gaming Laptops'].map(item => (
                <li key={item}>
                  <Link to="/products" style={{ color: '#5a7090', fontSize: '0.9rem', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#dde5f5')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#5a7090')}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#06c2d6', marginBottom: '1.25rem' }}>Services</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Computer Repair', 'Data Recovery', 'Custom PC Build', 'Network Setup', 'IT Consultation'].map(item => (
                <li key={item}>
                  <Link to="/services" style={{ color: '#5a7090', fontSize: '0.9rem', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#dde5f5')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#5a7090')}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#06c2d6', marginBottom: '1.25rem' }}>Contact</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li style={{ color: '#5a7090', fontSize: '0.9rem' }}>Mon–Fri: 9am – 6pm</li>
              <li style={{ color: '#5a7090', fontSize: '0.9rem' }}>Sat: 10am – 4pm</li>
              <li><a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" style={{ color: '#25d366', fontSize: '0.9rem', textDecoration: 'none' }}>WhatsApp Us</a></li>
              <li><a href="https://twitter.com/tech_satire" target="_blank" rel="noopener noreferrer" style={{ color: '#5a7090', fontSize: '0.9rem', textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = '#dde5f5')} onMouseLeave={e => (e.currentTarget.style.color = '#5a7090')}>Twitter: @tech_satire</a></li>
              <li><a href="https://instagram.com/vijosh_tech_consults" target="_blank" rel="noopener noreferrer" style={{ color: '#5a7090', fontSize: '0.9rem', textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = '#dde5f5')} onMouseLeave={e => (e.currentTarget.style.color = '#5a7090')}>Instagram: @vijosh_tech_consults</a></li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #1a2d4a', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: '#3a5070', fontSize: '0.8rem', margin: 0 }}>
            &copy; {new Date().getFullYear()} VIJOSH TECH CONSULTS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
