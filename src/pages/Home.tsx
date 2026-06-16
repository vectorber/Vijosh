import { Link } from 'react-router-dom'
import { generalInquiryUrl } from '../lib/whatsapp'

const MAIL = 'mailto:Vijoshconsults@gmail.com'

const WaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
)

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const services = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06c2d6" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
    title: 'Software Development',
    description: 'We build personalised software solutions for businesses — from web apps and internal tools to fully custom platforms tailored to how you work.',
    tag: 'Custom & Scalable',
    color: '#06c2d6',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
    title: 'Computer Repairs',
    description: 'Fast, reliable repairs for laptops and desktops. Hardware faults, screen replacements, overheating, boot issues — we fix it right the first time.',
    tag: 'Same-Day Available',
    color: '#f97316',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>,
    title: 'Network & WiFi Setup',
    description: 'Professional installation and configuration of routers, access points, and switches for homes and offices. Fast, stable, and secure connectivity.',
    tag: 'Home & Business',
    color: '#22c55e',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'CCTV Installation',
    description: 'Supply and installation of CCTV systems for homes, shops, and offices across Lagos. Remote viewing setup included.',
    tag: 'Security Solutions',
    color: '#a855f7',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06c2d6" strokeWidth="1.5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,
    title: 'Data Recovery',
    description: 'Lost files? Crashed drive? We recover data from failed hard drives, corrupted storage, and accidentally deleted files.',
    tag: 'No Data No Charge',
    color: '#06c2d6',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.5"><rect x="9" y="9" width="6" height="6"/><path d="M15 9h3l1-1V4l-1-1h-4l-1 1v3M9 9H6L5 8V4l1-1h4l1 1v3M15 15h3l1 1v4l-1 1h-4l-1-1v-3M9 15H6l-1 1v4l1 1h4l1-1v-3"/></svg>,
    title: 'Custom PC Builds',
    description: 'We spec and build custom computers to your exact needs and budget — gaming rigs, workstations, business machines, and everything in between.',
    tag: 'Built to Order',
    color: '#f97316',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>,
    title: 'IT Consulting',
    description: 'Not sure what tech solution your business needs? We assess your setup and recommend the right tools, systems, and infrastructure to help you grow.',
    tag: 'Strategy & Advice',
    color: '#a855f7',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    title: 'Software Support',
    description: 'OS reinstalls, antivirus setup, productivity software, drivers, and ongoing IT support for individuals and small businesses.',
    tag: 'Remote & On-Site',
    color: '#22c55e',
  },
]

export default function Home() {
  return (
    <div>
      <style>{`
        .btn-round {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.75rem;
          border-radius: 999px;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          text-decoration: none;
          cursor: pointer;
          border: none;
          transition: all 0.25s ease;
        }
        .btn-round-primary {
          background: linear-gradient(135deg, #06c2d6, #0891b2);
          color: white;
          box-shadow: 0 4px 20px rgba(6,194,214,0.35);
        }
        .btn-round-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(6,194,214,0.5);
          background: linear-gradient(135deg, #08d4ea, #06c2d6);
        }
        .btn-round-wa {
          background: linear-gradient(135deg, #25d366, #128c5e);
          color: white;
          box-shadow: 0 4px 20px rgba(37,211,102,0.3);
        }
        .btn-round-wa:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(37,211,102,0.5);
        }
        .btn-round-mail {
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          color: white;
          box-shadow: 0 4px 20px rgba(99,102,241,0.3);
        }
        .btn-round-mail:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(99,102,241,0.5);
        }
        .btn-round-outline {
          background: transparent;
          color: #dde5f5;
          border: 2px solid #1a2d4a;
          box-shadow: none;
        }
        .btn-round-outline:hover {
          border-color: #06c2d6;
          color: #06c2d6;
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(6,194,214,0.15);
        }
        .btn-round-outline-dark {
          background: transparent;
          color: #0f1829;
          border: 2px solid #0f1829;
        }
        .btn-round-outline-dark:hover {
          background: #0f1829;
          color: white;
          transform: translateY(-2px);
        }
        .service-card-fancy {
          background: #0f1829;
          border: 1px solid #1a2d4a;
          border-radius: 16px;
          padding: 1.75rem;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          cursor: default;
        }
        .service-card-fancy:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.4);
          border-color: #06c2d620;
        }
        .service-card-fancy:hover .service-icon-wrap {
          transform: scale(1.1) rotate(-3deg);
        }
        .service-icon-wrap {
          transition: transform 0.3s ease;
          display: inline-block;
          margin-bottom: 1rem;
        }
        .stat-item {
          text-align: center;
          padding: 1rem;
          border-radius: 12px;
          transition: all 0.25s ease;
        }
        .stat-item:hover {
          background: rgba(6,194,214,0.06);
          transform: translateY(-3px);
        }
        .step-card {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          padding: 1.25rem;
          background: #0f1829;
          border: 1px solid #1a2d4a;
          border-radius: 12px;
          transition: all 0.25s ease;
        }
        .step-card:hover {
          border-color: #06c2d640;
          transform: translateX(6px);
          box-shadow: 0 8px 30px rgba(0,0,0,0.2);
        }
        .intro-chip {
          padding: 1rem;
          background: #0f1829;
          border-radius: 10px;
          transition: all 0.25s ease;
        }
        .intro-chip:hover {
          transform: scale(1.04);
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }
        .contact-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          align-items: center;
        }
        @media (max-width: 640px) {
          .hero-btns { flex-direction: column; align-items: stretch; }
          .hero-btns a, .hero-btns button { justify-content: center; }
          .cta-btns { flex-direction: column; align-items: center; }
        }
      `}</style>

      {/* HERO */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '7rem 1.5rem 6rem',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #e8eaf6 0%, #e3f2fd 40%, #f3e5f5 100%)',
      }}>
        {/* Crystal shapes */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <div style={{ position: 'absolute', right: '-5%', top: '5%', width: '55%', height: '90%', background: 'linear-gradient(135deg,rgba(255,255,255,0.6),rgba(200,220,255,0.3),rgba(220,200,255,0.2))', backdropFilter: 'blur(40px)', borderRadius: '40px', transform: 'rotate(-8deg)', border: '1px solid rgba(255,255,255,0.8)', boxShadow: '0 25px 80px rgba(100,130,255,0.15)' }} />
          <div style={{ position: 'absolute', right: '5%', top: '15%', width: '40%', height: '70%', background: 'linear-gradient(135deg,rgba(255,255,255,0.7),rgba(210,230,255,0.4))', backdropFilter: 'blur(60px)', borderRadius: '30px', transform: 'rotate(4deg)', border: '1px solid rgba(255,255,255,0.9)', boxShadow: '0 15px 60px rgba(100,130,255,0.1)' }} />
          <div style={{ position: 'absolute', right: '15%', top: '25%', width: '25%', height: '50%', background: 'linear-gradient(135deg,rgba(255,255,255,0.8),rgba(230,240,255,0.5))', backdropFilter: 'blur(80px)', borderRadius: '20px', transform: 'rotate(-3deg)', border: '1px solid rgba(255,255,255,1)', boxShadow: '0 10px 40px rgba(100,130,255,0.08)' }} />
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem', background: 'rgba(6,194,214,0.12)', border: '1px solid rgba(6,194,214,0.35)', borderRadius: '999px', marginBottom: '2rem' }}>
            <div style={{ width: 8, height: 8, background: '#06c2d6', borderRadius: '50%' }} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#0891b2' }}>Smart Solutions. Real Impact. — Lagos, Nigeria</span>
          </div>

          <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.8rem,8vw,6.5rem)', lineHeight: 0.95, color: '#0f1829', margin: '0 0 1.5rem', textTransform: 'uppercase' }}>
            Your Technology<br />
            <span style={{ background: 'linear-gradient(135deg,#06c2d6,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Partner in Lagos</span>
          </h1>

          <p style={{ color: '#3a5070', fontSize: '1.1rem', lineHeight: 1.8, margin: '0 auto 2.5rem', maxWidth: '640px' }}>
            VIJOSH TECH CONSULTS designs, develops, and supports technology solutions that help businesses and individuals streamline operations, improve efficiency, and accelerate growth — from custom software and websites to IT infrastructure and consulting. Whatever tech need you have, we can provide.
          </p>

          <div className="hero-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'center', marginBottom: '5rem' }}>
            <Link to="/services" className="btn-round btn-round-primary">Explore Services</Link>
            <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-round btn-round-wa">
              <WaIcon /> Book Consultation
            </a>
            <a href={MAIL} className="btn-round btn-round-mail">
              <MailIcon /> Email Us
            </a>
            <Link to="/products" className="btn-round btn-round-outline-dark">Visit Store</Link>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', paddingTop: '3rem', borderTop: '1px solid rgba(0,0,0,0.1)' }}>
            {[
              { number: '8+', label: 'Services Offered' },
              { number: '100%', label: 'Custom Software' },
              { number: 'Lagos', label: 'Based & Trusted' },
              { number: '24hr', label: 'Response Time' },
            ].map(stat => (
              <div key={stat.label} className="stat-item">
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '2.2rem', color: '#06c2d6', lineHeight: 1 }}>{stat.number}</div>
                <div style={{ color: '#5a7090', fontSize: '0.82rem', marginTop: '0.25rem', letterSpacing: '0.05em' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ background: '#0d1424', borderTop: '1px solid #1a2d4a', borderBottom: '1px solid #1a2d4a' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '3rem', alignItems: 'center' }}>
          <div>
            <div className="section-line" />
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem,3vw,2.8rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 1rem' }}>
              We Build. We Fix.<br />We Grow Your Business.
            </h2>
            <p style={{ color: '#8aa2c0', lineHeight: 1.8, fontSize: '0.95rem', margin: '0 0 1.5rem' }}>
              From a broken laptop to a full enterprise software system — VIJOSH TECH CONSULTS handles it all. We are a passionate new tech company based in Lagos, committed to delivering world-class solutions at honest prices.
            </p>
            <div className="contact-row">
              <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-round btn-round-wa" style={{ fontSize: '0.82rem', padding: '0.55rem 1.2rem' }}>
                <WaIcon /> WhatsApp
              </a>
              <a href={MAIL} className="btn-round btn-round-mail" style={{ fontSize: '0.82rem', padding: '0.55rem 1.2rem' }}>
                <MailIcon /> Email Us
              </a>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {[
              { title: 'Software Dev', color: '#06c2d6' },
              { title: 'IT Consulting', color: '#a855f7' },
              { title: 'Repairs', color: '#f97316' },
              { title: 'Networking', color: '#22c55e' },
              { title: 'CCTV', color: '#06c2d6' },
              { title: 'Data Recovery', color: '#f97316' },
            ].map(item => (
              <div key={item.title} className="intro-chip" style={{ borderLeft: `3px solid ${item.color}`, border: `1px solid ${item.color}25`, borderLeft: `3px solid ${item.color}` }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1rem', color: '#dde5f5', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-line" style={{ margin: '0 auto 0.75rem' }} />
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(2rem,4vw,3rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 0.75rem' }}>What We Offer</h2>
          <p style={{ color: '#5a7090', fontSize: '1rem', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>Professional tech services for individuals and businesses — delivered with speed, honesty, and expertise.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: '1.25rem' }}>
          {services.map((service, i) => (
            <div key={i} className="service-card-fancy">
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg,${service.color},transparent)`, borderRadius: '16px 16px 0 0' }} />
              <div className="service-icon-wrap">{service.icon}</div>
              <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.15rem', color: '#dde5f5', margin: '0 0 0.6rem', textTransform: 'uppercase' }}>{service.title}</h3>
              <p style={{ color: '#5a7090', fontSize: '0.85rem', lineHeight: 1.7, margin: '0 0 1rem' }}>{service.description}</p>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: service.color, border: `1px solid ${service.color}30`, padding: '0.2rem 0.7rem', borderRadius: '999px', background: `${service.color}10` }}>{service.tag}</span>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/services" className="btn-round btn-round-primary">View All Services &amp; Pricing</Link>
          <a href={MAIL} className="btn-round btn-round-mail"><MailIcon /> Email for a Quote</a>
        </div>
      </section>

      {/* SOFTWARE DEV HIGHLIGHT */}
      <section style={{ background: '#0d1424', borderTop: '1px solid #1a2d4a', borderBottom: '1px solid #1a2d4a' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem 1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div className="section-line" />
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem,3vw,2.8rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 1rem' }}>
              Personalised Software<br />
              <span style={{ background: 'linear-gradient(135deg,#06c2d6,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>For Your Business</span>
            </h2>
            <p style={{ color: '#8aa2c0', lineHeight: 1.8, fontSize: '0.95rem', margin: '0 0 1.5rem' }}>
              Off-the-shelf software doesn't always fit. We design and build custom software solutions — web applications, business management systems, inventory tools, booking platforms, and more — built specifically around how your business operates.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Web & mobile applications', 'Business automation tools', 'Inventory & POS systems', 'Custom dashboards & reporting', 'Ongoing maintenance & support'].map(item => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#8aa2c0', fontSize: '0.9rem' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06c2d6" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                  {item}
                </li>
              ))}
            </ul>
            <div className="contact-row">
              <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-round btn-round-wa">
                <WaIcon /> Discuss Your Project
              </a>
              <a href={MAIL} className="btn-round btn-round-mail">
                <MailIcon /> Email Us
              </a>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { step: '01', title: 'Consultation', body: 'We understand your business needs and goals.' },
              { step: '02', title: 'Design & Proposal', body: 'We map out the solution and give you a clear quote.' },
              { step: '03', title: 'Build & Test', body: 'We develop and rigorously test your software.' },
              { step: '04', title: 'Deploy & Support', body: 'We launch it and stay with you long-term.' },
            ].map(item => (
              <div key={item.step} className="step-card">
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, fontSize: '0.85rem', color: '#06c2d6', flexShrink: 0, marginTop: '0.1rem' }}>{item.step}</span>
                <div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1rem', color: '#dde5f5', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{item.title}</div>
                  <div style={{ color: '#5a7090', fontSize: '0.85rem', lineHeight: 1.6 }}>{item.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPUTERS TEASER */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem 1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div className="section-line" />
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem,3vw,2.8rem)', textTransform: 'uppercase', color: '#dde5f5', margin: 0 }}>Also — We Sell Computers</h2>
          </div>
          <Link to="/products" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#06c2d6', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'gap 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.gap = '0.7rem')}
            onMouseLeave={e => (e.currentTarget.style.gap = '0.4rem')}>
            Visit Store <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </Link>
        </div>
        <p style={{ color: '#5a7090', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '560px', marginBottom: '2rem' }}>
          Need a new machine? We stock quality laptops, desktops, gaming PCs, and workstations — all tested and ready to go. We also build custom PCs to your exact specs and budget.
        </p>
        <Link to="/products" className="btn-round btn-round-outline">Browse Computers &amp; Accessories</Link>
      </section>

      {/* CTA — READY TO BUILD */}
      <section style={{ margin: '0 1.5rem 5rem', borderRadius: '24px', overflow: 'hidden', background: 'linear-gradient(135deg, #0f1829 0%, #0d1424 50%, #130d24 100%)', border: '1px solid #1a2d4a', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%, rgba(6,194,214,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(99,102,241,0.08) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '5rem 2rem', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem', background: 'rgba(6,194,214,0.08)', border: '1px solid rgba(6,194,214,0.2)', borderRadius: '999px', marginBottom: '1.5rem' }}>
            <div style={{ width: 8, height: 8, background: '#06c2d6', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06c2d6' }}>Lagos, Nigeria — Available Now</span>
          </div>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,5rem)', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 0.5rem', lineHeight: 0.95 }}>
            Ready to Work
          </h2>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,5rem)', textTransform: 'uppercase', margin: '0 0 1.5rem', lineHeight: 0.95, background: 'linear-gradient(135deg,#06c2d6,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Or Build With Us?
          </h2>
          <p style={{ color: '#5a7090', margin: '0 auto 3rem', fontSize: '1.05rem', maxWidth: '560px', lineHeight: 1.8 }}>
            Based in Lagos and serving clients across Nigeria. Whether you need a repair, a new system, or a fully custom software solution — we are ready. Reach out and let's make it happen.
          </p>
          <div className="cta-btns" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-round btn-round-wa" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
              <WaIcon /> Chat on WhatsApp
            </a>
            <a href={MAIL} className="btn-round btn-round-mail" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
              <MailIcon /> Send Us an Email
            </a>
            <Link to="/services" className="btn-round btn-round-outline" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}>
              See All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
