import { Link } from 'react-router-dom'
import { generalInquiryUrl, serviceInquiryUrl } from '../lib/whatsapp'
import { VJMark } from '../components/Logo'

const WaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
)

const offers = [
  { tag: 'Most booked', title: 'Networking setups', desc: 'Offices and homes, built to stay up — structured cabling, Wi-Fi, switches & power.', accent: '#1657FF', href: '/services' },
  { tag: 'Shop & support', title: 'ICT products & devices', desc: 'Laptops, desktops, servers & peripherals — sold and supported by one team.', accent: '#20E3B2', href: '/products' },
  { tag: 'Same-day', title: 'Repairs & IT support', desc: 'Laptops, desktops, printers — fixed fast, explained plainly, warranted.', accent: '#1657FF', href: '/services' },
  { tag: 'Strategy', title: 'Digital consulting', desc: 'Technology advice, procurement & rollout for growing brands.', accent: '#FDB94E', href: '/services' },
  { tag: 'No fix — no pay', title: 'Data recovery', desc: 'HDDs, SSDs, USB & phones. We recover what others call lost — or you pay nothing.', accent: '#1657FF', href: '/services' },
  { tag: 'Security', title: 'CCTV & access control', desc: 'Cameras, NVRs, smart locks & alarms — supply, install & handover.', accent: '#20E3B2', href: '/services' },
  { tag: 'Custom builds', title: 'Software & websites', desc: 'Business websites, portals & internal tools — design → deploy → maintain.', accent: '#FDB94E', href: '/services' },
  { tag: 'Stay online', title: 'Managed IT / retainer', desc: 'Proactive care: updates, backups, monitoring & priority callouts.', accent: '#1657FF', href: '/services' },
]

const process = [
  { n: '01', t: 'Talk', d: 'Tell us the problem on WhatsApp. We diagnose and quote — fast and plain.' },
  { n: '02', t: 'Fix / build / supply', d: 'We do the work in our shop or on-site, keeping you updated.' },
  { n: '03', t: 'Hand over & support', d: 'You get a working result + warranty + aftercare. We stay reachable.' },
]

const testimonials = [
  { q: 'Fixed our office network in one afternoon — no more drops. The team explained everything.', a: '— Facilities lead, Ikeja' },
  { q: 'They recovered 300GB we thought was gone. Professional and honest about cost upfront.', a: '— Studio owner, Yaba' },
  { q: 'Our new site actually brings enquiries. Support is on WhatsApp, not a ticket queue.', a: '— Founder, Surulere' },
]

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section style={{ position: 'relative', overflow: 'hidden', minHeight: '92vh', display: 'flex', alignItems: 'center', padding: '5.5rem 1.5rem 4.5rem', background: 'radial-gradient(1200px 600px at 50% -10%, rgba(22,87,255,0.22), transparent 60%), radial-gradient(800px 500px at 95% 10%, rgba(32,227,178,0.16), transparent 60%), linear-gradient(180deg, #0A1931 0%, #0D2148 35%, #0A1931 100%)' }}>
        <div className="grid-decoration" style={{ opacity: 0.85 }} />
        <div style={{ position: 'absolute', width: 520, height: 520, right: '6%', top: '14%', borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, rgba(32,227,178,0.55), rgba(22,87,255,0.35) 45%, transparent 70%)', filter: 'blur(18px)', opacity: 0.55, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: '-1%', top: '8%', bottom: '8%', width: '44%', opacity: 0.07, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 100 72" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ maxWidth: 560 }}><path d="M6 8 L32 62 L58 8" stroke="#1657FF" strokeWidth="11" strokeLinecap="round" fill="none"/><path d="M58 8 H90 V46 C90 58 82 66 70 66" stroke="#20E3B2" strokeWidth="11" strokeLinecap="round" fill="none"/><circle cx="6" cy="8" r="6.5" fill="#FDB94E"/><circle cx="70" cy="66" r="6.5" fill="#FDB94E"/></svg>
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'minmax(0, 1.05fr) minmax(320px, 0.9fr)', gap: '3rem', alignItems: 'center' }}>
          <div>
            <div className="reveal" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.4rem 0.9rem 0.4rem 0.45rem', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.11)', borderRadius: '999px', backdropFilter: 'blur(12px)' }}>
              <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg,#1657FF,#20E3B2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><VJMark size={15} /></span>
              <span style={{ fontWeight: 600, fontSize: '0.76rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C7D6F3' }}>Vijosh Tech Consults · Lagos</span>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FDB94E', boxShadow: '0 0 10px rgba(253,185,78,0.8)', animation: 'pulse-dot 1.6s ease infinite' }} />
            </div>
            <h1 className="reveal stagger-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2.7rem, 6vw, 4.9rem)', lineHeight: 0.92, color: '#fff', margin: '1.2rem 0 0.9rem' }}>
              We build to keep<br /><span className="gradient-text-mint">you online.</span>
            </h1>
            <p className="reveal stagger-2" style={{ color: '#9BB0D6', fontSize: '1.06rem', lineHeight: 1.7, margin: '0 0 1.9rem', maxWidth: 560 }}>
              Networking, ICT products, repairs and digital consulting — <strong style={{ color: '#fff', fontWeight: 700 }}>sold and supported by one team</strong>. Offices and homes, built to stay up.
            </p>
            <div className="reveal stagger-3" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', marginBottom: '1.1rem' }}>
              <a href="#what-we-offer" className="btn btn-primary" style={{ padding: '0.92rem 1.55rem', fontSize: '0.96rem' }}>What we offer ↓</a>
              <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ padding: '0.92rem 1.35rem' }}><WaIcon /> Book a call</a>
              <Link to="/products" style={{ color: '#9BB0D6', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', padding: '0.35rem 0.5rem' }}>Visit store</Link>
            </div>
            <div className="reveal stagger-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', color: '#6D7FA8', fontSize: '0.78rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: '#FDB94E' }} />vijosh.vercel.app</span>
              <span>·</span><span>WhatsApp replies within hours</span>
            </div>
          </div>

          <div className="reveal stagger-2 glass card-hover" style={{ borderRadius: '22px', padding: '1.6rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg,#1657FF,#20E3B2,#FDB94E)' }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.1rem' }}>
              <span style={{ fontWeight: 800, fontFamily: 'var(--font-display)', fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9BB0D6' }}>What we do</span>
              <span style={{ fontSize: '0.72rem', color: '#FDB94E', fontWeight: 700, background: 'rgba(253,185,78,0.12)', border: '1px solid rgba(253,185,78,0.22)', padding: '0.25rem 0.6rem', borderRadius: '999px' }}>One team</span>
            </div>
            {[
              { title: 'Networking setups', sub: 'Offices and homes, built to stay up', accent: '#1657FF' },
              { title: 'ICT products & devices', sub: 'Sold and supported by one team', accent: '#20E3B2' },
              { title: 'Repairs & IT support', sub: 'Fixed fast, explained plainly', accent: '#1657FF' },
              { title: 'Digital consulting', sub: 'Technology advice for growing brands', accent: '#FDB94E' },
            ].map(s => (
              <div key={s.title} style={{ display: 'flex', gap: '0.9rem', padding: '0.85rem 0', borderBottom: '1px solid var(--border)', alignItems: 'flex-start' }}>
                <span style={{ width: 3, alignSelf: 'stretch', borderRadius: 2, background: s.accent, flexShrink: 0, minHeight: 36 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 750, fontSize: '0.98rem', color: '#fff', lineHeight: 1.15 }}>{s.title}</div>
                  <div style={{ color: '#9BB0D6', fontSize: '0.82rem', lineHeight: 1.5, marginTop: 2 }}>{s.sub}</div>
                </div>
              </div>
            ))}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.6rem', marginTop: '1.1rem' }}>
              {[{ k: '500+', l: 'devices sold' }, { k: '1.2k+', l: 'repairs' }, { k: '24h', l: 'avg reply' }].map(m => (
                <div key={m.l} style={{ textAlign: 'center', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '0.7rem 0.4rem' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#fff', fontSize: '1.05rem' }}>{m.k}</div>
                  <div style={{ color: '#6D7FA8', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '1rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '1rem 2rem', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 600 }}>
          <span style={{ color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: '0.72rem' }}>Trusted for</span>
          {['Certified technicians', 'Warranty on repairs', 'Same-day service', 'WhatsApp support', 'Lagos based'].map(t => (
            <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FDB94E', boxShadow: '0 0 10px rgba(253,185,78,0.6)' }} />{t}</span>
          ))}
        </div>
      </section>

      {/* WHAT WE OFFER — full, startup-grade */}
      <section id="what-we-offer" style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem 2.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem 2rem', alignItems: 'end', marginBottom: '1.6rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#FDB94E', boxShadow: '0 0 12px rgba(253,185,78,0.7)' }} />
              <span style={{ fontWeight: 800, fontSize: '0.74rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>What we offer</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.7rem, 3.2vw, 2.6rem)', color: 'var(--text-primary)', margin: '0 0 0.6rem', lineHeight: 1 }}>
              Everything to get you online<br /><span style={{ color: '#1657FF' }}>— and keep you there.</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.65, margin: 0, maxWidth: 640 }}>
              One partner, end-to-end: we design, supply, install and support. No bouncing between vendors.
            </p>
          </div>
          <Link to="/services" style={{ color: '#1657FF', fontWeight: 700, fontSize: '0.92rem', textDecoration: 'none', whiteSpace: 'nowrap' }}>View all services →</Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.1rem' }}>
          {offers.map(o => (
            <Link key={o.title} to={o.href} style={{ textDecoration: 'none' }} className="glass card-hover" >
              <div style={{ padding: '1.55rem', borderRadius: 'var(--radius-card)', borderLeft: `3px solid ${o.accent}`, height: '100%', position: 'relative', overflow: 'hidden', background: 'var(--bg-glass)', border: '1px solid var(--border)', borderLeftWidth: '3px', borderLeftColor: o.accent }}>
                <div style={{ position: 'absolute', top: 0, right: 0, width: 140, height: 140, background: `radial-gradient(circle at 70% 20%, ${o.accent}16, transparent 65%)`, pointerEvents: 'none' }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.9rem', position: 'relative' }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: o.accent, background: `${o.accent}12`, border: `1px solid ${o.accent}22`, padding: '0.28rem 0.6rem', borderRadius: '999px' }}>{o.tag}</span>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: o.accent, boxShadow: `0 0 10px ${o.accent}88` }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 750, fontSize: '1.08rem', color: 'var(--text-primary)', margin: '0 0 0.4rem', position: 'relative' }}>{o.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, margin: 0, position: 'relative' }}>{o.desc}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', marginTop: '1rem', fontWeight: 700, fontSize: '0.84rem', color: o.accent, position: 'relative' }}>Learn more →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="glass" style={{ marginTop: '1.1rem', borderRadius: '16px', padding: '1rem 1.2rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}><strong style={{ color: 'var(--text-primary)' }}>Not sure what you need?</strong> Tell us the goal — we recommend the right stack and quote.</span>
          <span style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <a href={serviceInquiryUrl('help me choose the right service')} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.6rem 1.1rem', fontSize: '0.85rem' }}>Get a recommendation</a>
            <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '0.6rem 1.1rem', fontSize: '0.85rem' }}>Chat on WhatsApp</a>
          </span>
        </div>
      </section>

      {/* How it works */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem 1.5rem 2.5rem' }}>
        <div className="section-line" />
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--text-primary)', margin: '0 0 0.35rem' }}>How it works</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', margin: '0 0 1.25rem' }}>Three steps, zero hassle.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
          {process.map(s => (
            <div key={s.n} className="glass" style={{ padding: '1.4rem', borderRadius: '16px', display: 'flex', gap: '1rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.35rem', color: '#1657FF', lineHeight: 1 }}>{s.n}</span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 750, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{s.t}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem 2.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          {testimonials.map(t => (
            <div key={t.q} className="glass" style={{ padding: '1.4rem', borderRadius: '16px', borderLeft: '3px solid #FDB94E' }}>
              <p style={{ color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.65, margin: '0 0 0.6rem', fontSize: '0.92rem' }}>"{t.q}"</p>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600 }}>{t.a}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem 5rem' }}>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '24px', padding: '3rem 2rem', textAlign: 'center', background: 'linear-gradient(180deg, #0A1931 0%, #0F2342 100%)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="grid-decoration" style={{ opacity: 0.55 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(600px 300px at 50% 0%, rgba(22,87,255,0.18), transparent 60%)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.9rem' }}>
              <VJMark size={22} /><span style={{ color: '#20E3B2', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Vijosh Tech Consults</span>
              <span style={{ background: 'rgba(253,185,78,0.14)', border: '1px solid rgba(253,185,78,0.28)', color: '#FDB94E', fontWeight: 700, fontSize: '0.68rem', padding: '0.2rem 0.55rem', borderRadius: '999px' }}>vijosh.vercel.app</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.65rem, 3vw, 2.35rem)', color: '#fff', margin: '0 0 0.5rem' }}>Ready to keep your business online?</h2>
            <p style={{ color: '#9BB0D6', fontSize: '0.98rem', margin: '0 0 1.75rem' }}>Talk to us today — we reply on WhatsApp within hours.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
              <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.88rem 1.6rem' }}><WaIcon /> Start a conversation</a>
              <Link to="/contact" className="btn btn-ghost" style={{ padding: '0.88rem 1.6rem' }}>Contact us</Link>
            </div>
            <p style={{ color: '#FDB94E', fontWeight: 700, fontSize: '0.80rem', letterSpacing: '0.06em', margin: '1.6rem 0 0' }}>We build to keep you online.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
