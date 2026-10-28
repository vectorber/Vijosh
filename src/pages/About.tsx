import { generalInquiryUrl } from '../lib/whatsapp'
import { VJMark } from '../components/Logo'

const WaIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
)

const stats = [
  { number: '500+', label: 'Computers Sold', color: '#1657FF' },
  { number: '1.2k+', label: 'Repairs Completed', color: '#20E3B2' },
  { number: '97%', label: 'Satisfaction', color: '#FDB94E' },
  { number: '8 Yrs', label: 'In Business', color: '#1657FF' },
  { number: '50+', label: 'Business Clients', color: '#20E3B2' },
]

export default function About() {
  return (
    <div>
      <section style={{ background: 'linear-gradient(180deg,#0A1931 0%,#0F2342 60%,#0A1931 100%)', position: 'relative', overflow: 'hidden', padding: '5rem 1.5rem 4rem' }}>
        <div className="grid-decoration" />
        <div style={{ position: 'absolute', width: 460, height: 460, right: '4%', top: '12%', borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, rgba(22,87,255,0.22), transparent 65%)', filter: 'blur(14px)', opacity: 0.6, pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '3rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem 0.35rem 0.5rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', borderRadius: '999px', marginBottom: '1.25rem' }}>
              <span style={{ width: 26, height: 26, borderRadius: '50%', background: 'linear-gradient(135deg,#1657FF,#20E3B2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><VJMark size={14} /></span>
              <span style={{ fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9BB0D6' }}>Our story</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2.2rem,5vw,3.6rem)', color: '#fff', margin: '0 0 1rem', lineHeight: 0.95 }}>
              Built on trust,<br /><span className="gradient-text-mint">driven by tech.</span>
            </h1>
            <p style={{ color: '#9BB0D6', fontSize: '1.02rem', lineHeight: 1.7, maxWidth: 520 }}>
              A new-generation tech startup in Lagos — we design, supply and support the technology that keeps homes and businesses online.
            </p>
          </div>
          <div className="glass card-hover" style={{ borderRadius: '22px', padding: '1.9rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg,#1657FF,#20E3B2,#FDB94E)' }} />
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.08rem', color: '#fff', margin: '0 0 0.75rem' }}>We build to keep you online.</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, margin: '0 0 1.2rem' }}>
              Offices and homes, built to stay up. Sold and supported by one team — from networking and devices to repairs and consulting.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Networking', 'ICT products', 'Repairs & support', 'Consulting'].map(t => (
                <span key={t} style={{ padding: '0.35rem 0.7rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', color: '#fff' }}>{t}</span>
              ))}
            </div>
            <p style={{ color: '#FDB94E', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.06em', margin: '1rem 0 0' }}>vijosh.vercel.app</p>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2.75rem 1.5rem 5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: '1rem', marginBottom: '2.75rem' }}>
          {stats.map(s => (
            <div key={s.label} className="glass card-hover" style={{ padding: '1.5rem', textAlign: 'center', borderRadius: '16px', borderTop: `3px solid ${s.color}` }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.1rem', color: s.color, lineHeight: 1 }}>{s.number}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginTop: '0.4rem', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
          <div className="glass" style={{ padding: '1.75rem', borderRadius: '18px', borderLeft: '3px solid #1657FF' }}>
            <div className="section-line" style={{ marginBottom: '1rem' }} />
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', color: 'var(--text-primary)', margin: '0 0 0.6rem' }}>Why we started</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.93rem', margin: '0 0 0.6rem' }}>
              VIJOSH TECH CONSULTS was founded to bring quality tech within reach — honest pricing, reliable gear, and repairs explained plainly.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.93rem', margin: 0 }}>
              Every device we sell is inspected and stress-tested. Every repair comes with a warranty. Your uptime is our job.
            </p>
          </div>
          <div className="glass" style={{ padding: '1.75rem', borderRadius: '18px', borderLeft: '3px solid #20E3B2' }}>
            <div className="section-line" style={{ marginBottom: '1rem', background: 'linear-gradient(90deg,#20E3B2,#1657FF)' }} />
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', color: 'var(--text-primary)', margin: '0 0 0.9rem' }}>How we work</h2>
            {[
              { title: 'Honesty', body: "We tell you what's wrong and what it'll cost — no surprises." },
              { title: 'Quality', body: 'Reliable components and we stand behind every job.' },
              { title: 'Speed', body: 'Most repairs same day. Orders within 48 hours.' },
              { title: 'Support', body: 'Real answers on WhatsApp, not bots.' },
            ].map(v => (
              <div key={v.title} style={{ display: 'flex', gap: '0.85rem', padding: '0.55rem 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ width: 3, background: 'linear-gradient(180deg,#1657FF,#20E3B2)', borderRadius: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{v.title}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: 1.5 }}>{v.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderRadius: '20px', overflow: 'hidden', background: 'linear-gradient(180deg,#0A1931,#0F2342)', border: '1px solid rgba(255,255,255,0.08)', position: 'relative', padding: '2.2rem 2rem', display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="grid-decoration" style={{ opacity: 0.5 }} />
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <VJMark size={36} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', fontSize: '1.05rem' }}>Talk to the team</div>
              <div style={{ color: '#FDB94E', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.04em' }}>vijosh.vercel.app · We reply on WhatsApp within hours.</div>
            </div>
          </div>
          <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ position: 'relative', zIndex: 1 }}><WaIcon /> Chat on WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
