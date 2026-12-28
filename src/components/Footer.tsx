import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer
      style={{
        background: '#09090B',
        borderTop: '1px solid var(--dark-line)',
        padding: '26px 0',
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        color: '#73737D',
      }}
    >
      <div
        className="vj-wrap"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
        }}
      >
        <span>© {new Date().getFullYear()} VIJOSH TECH CONSULTS · LAGOS</span>
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
          <Link to="/products" style={{ textDecoration: 'none', color: '#A1A1AA' }}>Store</Link>
          <Link to="/services" style={{ textDecoration: 'none', color: '#A1A1AA' }}>Services</Link>
          <Link to="/about" style={{ textDecoration: 'none', color: '#A1A1AA' }}>About</Link>
          <Link to="/contact" style={{ textDecoration: 'none', color: '#A1A1AA' }}>Contact</Link>
          <Link to="/admin" style={{ textDecoration: 'none', color: '#787885' }}>Admin</Link>
          <a href="https://instagram.com/vijosh_tech_consults" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: '#A1A1AA' }}>Instagram</a>
          <a href="https://twitter.com/tech_satire" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: '#A1A1AA' }}>Twitter / X</a>
        </div>
        <span style={{ color: 'var(--mint)' }}>We build to keep you online.</span>
      </div>
    </footer>
  )
}
