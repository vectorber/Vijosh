import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '6rem 1.5rem', textAlign: 'center' }}>
      <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,5rem)', color: '#dde5f5', marginBottom: '1rem' }}>Page Not Found</h1>
      <p style={{ color: '#8aa2c0', lineHeight: 1.8, marginBottom: '2rem' }}>
        The page you're looking for doesn't exist. Use the links below to continue exploring.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <Link to="/" className="btn-primary">Home</Link>
        <Link to="/products" className="btn-secondary">Products</Link>
      </div>
    </div>
  )
}
