import { generalInquiryUrl } from '../lib/whatsapp'
import { VJMark } from '../components/Logo'

export default function Contact() {
  return (
    <div>
      <section style={{ background: 'linear-gradient(180deg,#0A1931 0%,#0F2342 60%,#0A1931 100%)', position: 'relative', overflow: 'hidden', padding: '4.5rem 1.5rem 3.5rem' }}>
        <div className="grid-decoration" />
        <div style={{ position: 'absolute', width: 420, height: 420, right: '6%', top: '10%', borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, rgba(32,227,178,0.18), transparent 65%)', filter: 'blur(10px)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem 0.35rem 0.5rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', borderRadius: '999px', marginBottom: '1.2rem' }}>
            <span style={{ width: 26, height: 26, borderRadius: '50%', background: 'linear-gradient(135deg,#1657FF,#20E3B2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><VJMark size={14} /></span>
            <span style={{ fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9BB0D6' }}>Contact</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2.2rem,5vw,3.4rem)', color: '#fff', margin: '0 0 0.6rem', lineHeight: 1 }}>Talk to us.</h1>
          <p style={{ color: '#9BB0D6', lineHeight: 1.65, margin: 0, maxWidth: 520 }}>Questions about products, services or custom builds? We reply on WhatsApp within hours.</p>
        </div>
      </section>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2.25rem 1.5rem 5rem', display: 'grid', gap: '1.15rem' }}>
        <div className="glass card-hover" style={{ borderRadius: '18px', padding: '1.9rem', borderLeft: '3px solid #1657FF' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.12rem', color: 'var(--text-primary)', margin: '0 0 0.4rem' }}>WhatsApp</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 1.1rem', fontSize: '0.93rem' }}>Chat directly with our team for quotes, support or orders.</p>
          <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Message us on WhatsApp</a>
        </div>
        <div className="glass card-hover" style={{ borderRadius: '18px', padding: '1.9rem', borderLeft: '3px solid #20E3B2' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.12rem', color: 'var(--text-primary)', margin: '0 0 0.4rem' }}>Business hours</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0, fontSize: '0.93rem' }}>Monday – Saturday: 9:00 AM – 7:00 PM<br />Sunday: Closed</p>
        </div>
        <div className="glass card-hover" style={{ borderRadius: '18px', padding: '1.9rem', borderLeft: '3px solid #FDB94E', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.12rem', color: 'var(--text-primary)', margin: '0 0 0.2rem' }}>On the web</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>vijosh.vercel.app</p>
          </div>
          <span style={{ color: '#FDB94E', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.05em' }}>We build to keep you online.</span>
        </div>
      </div>
    </div>
  )
}
