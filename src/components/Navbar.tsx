import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { generalInquiryUrl } from '../lib/whatsapp'
import { useCart } from '../context/CartContext'
import { VJMark } from './Logo'

const navLinks = [
  { to: '/products', label: 'Store' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { totalCount, openCart } = useCart()

  const handleSearchShortcut = () => {
    if (location.pathname === '/' || location.pathname === '/products') {
      document.getElementById('store')?.scrollIntoView({ behavior: 'smooth' })
      window.setTimeout(() => document.getElementById('vj-store-search-input')?.focus(), 280)
    } else {
      navigate('/products')
      window.setTimeout(() => document.getElementById('vj-store-search-input')?.focus(), 320)
    }
  }

  return (
    <header className="vj-nav">
      <nav className="vj-wrap vj-nav-inner" aria-label="Primary">
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: '-0.02em',
            color: '#fff',
            flexShrink: 0,
          }}
        >
          <VJMark size={26} />
          <span>Vijosh Tech</span>
        </Link>

        <div className="vj-nav-links">
          {location.pathname === '/' ? (
            <>
              <a href="#store" className="vj-nav-link">Store</a>
              <a href="#builder" className="vj-nav-link">Build Quote</a>
              <a href="#ops" className="vj-nav-link">Track / Fix</a>
              <a href="#work" className="vj-nav-link">Field Log</a>
              <a href="#services" className="vj-nav-link">Services</a>
            </>
          ) : (
            navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`vj-nav-link ${location.pathname === link.to ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="vj-icon-btn hide-sm"
            onClick={handleSearchShortcut}
            title="Search store (/)"
            aria-label="Search store"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span style={{ fontSize: 10, color: '#71717A', border: '1px solid #34343E', padding: '1px 5px', borderRadius: 3 }}>
              /
            </span>
          </button>

          <button
            type="button"
            className="vj-icon-btn"
            onClick={openCart}
            aria-label="Open shopping cart"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
            </svg>
            <span className="hide-sm">Cart</span>
            <span className="vj-cart-badge">{totalCount}</span>
          </button>

          <a
            href={generalInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-mint btn-sm hide-sm"
          >
            WA Desk
          </a>

          <button
            type="button"
            className="vj-burger"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="vj-mobile-drawer">
          <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/products" onClick={() => setMobileOpen(false)}>Store</Link>
          <Link to="/services" onClick={() => setMobileOpen(false)}>Services</Link>
          <Link to="/about" onClick={() => setMobileOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
        </div>
      )}
    </header>
  )
}
