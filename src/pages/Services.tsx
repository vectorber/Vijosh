import { useState } from 'react'
import { generalInquiryUrl, serviceInquiryUrl } from '../lib/whatsapp'
import services from '../data/services'

const MAIL = 'mailto:Vijoshconsults@gmail.com'

const WaIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
)

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const categories = [
  { id: 'all', label: 'All', icon: <span>🛠️</span> },
  { id: 'repair', label: 'Repair', icon: <span>🔧</span> },
  { id: 'data-recovery', label: 'Recovery', icon: <span>💾</span> },
  { id: 'custom-build', label: 'Custom Build', icon: <span>🖥️</span> },
  { id: 'network', label: 'Network', icon: <span>📡</span> },
  { id: 'software', label: 'Software', icon: <span>💻</span> },
  { id: 'it-support', label: 'Support', icon: <span>🎧</span> },
]

const serviceIcons: Record<string, JSX.Element> = {
  wrench: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1657FF" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  database: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1657FF" strokeWidth="1.5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,
  cpu: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1657FF" strokeWidth="1.5"><rect x="9" y="9" width="6" height="6"/><path d="M15 9h3l1-1V4l-1-1h-4l-1 1v3M9 9H6L5 8V4l1-1h4l1 1v3M15 15h3l1 1v4l-1 1h-4l-1-1v-3M9 15H6l-1 1v4l1 1h4l1-1v-3"/></svg>,
  wifi: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1657FF" strokeWidth="1.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>,
  monitor: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1657FF" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  headset: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1657FF" strokeWidth="1.5"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('default')

  let filtered = services.filter(service => {
    const matchCat = activeCategory === 'all' || service.id === activeCategory
    const matchSearch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  if (sortBy === 'name-asc') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))
  if (sortBy === 'name-desc') filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name))

  return (
    <div>
      <style>{`
        .store-btn { display:inline-flex; align-items:center; gap:0.45rem; padding:0.65rem 1.4rem; border-radius:12px; font-family:var(--font-body); font-weight:700; font-size:0.88rem; text-decoration:none; cursor:pointer; border:1px solid transparent; transition:all 0.25s ease; }
        .store-btn-cyan { background:linear-gradient(135deg,#1657FF,#1DBE9B); color:white; box-shadow:0 6px 20px rgba(22,87,255,0.30); }
        .store-btn-cyan:hover { transform:translateY(-2px); box-shadow:0 10px 28px rgba(22,87,255,0.42); }
        .store-btn-wa { background:linear-gradient(135deg,#25d366,#128c5e); color:white; }
        .store-btn-wa:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(37,211,102,0.42); }
        .store-btn-mail { background:linear-gradient(135deg,#0A1931,#0F2342); color:#fff; border-color:rgba(255,255,255,0.12); }
        .store-btn-mail:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(10,25,49,0.35); }
        .store-btn-ghost { background:transparent; color:var(--text-primary); border:1.5px solid var(--border); }
        .store-btn-ghost:hover { border-color:var(--blue); color:var(--blue); transform:translateY(-2px); }
        .cat-btn { display:inline-flex; align-items:center; gap:0.4rem; padding:0.5rem 1.1rem; border-radius:999px; font-family:var(--font-body); font-weight:600; font-size:0.8rem; letter-spacing:0.04em; cursor:pointer; border:1.5px solid var(--border); background:transparent; color:var(--text-muted); transition:all 0.2s ease; }
        .cat-btn:hover { border-color:rgba(22,87,255,0.35); color:var(--text-primary); }
        .cat-btn.active { background:rgba(22,87,255,0.10); border-color:#1657FF; color:#1657FF; }
        .service-card { background:var(--bg-glass); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); border:1px solid var(--border); border-radius:16px; overflow:hidden; transition:all 0.3s ease; display:flex; flex-direction:column; }
        .service-card:hover { transform:translateY(-6px); box-shadow:0 24px 60px rgba(0,0,0,0.35); border-color:rgba(22,87,255,0.18); }
        .service-card:hover .card-icon { transform:scale(1.08); }
        .card-icon { transition:transform 0.3s ease; }
        .trust-badge { display:inline-flex; align-items:center; gap:0.3rem; padding:0.25rem 0.7rem; border-radius:999px; font-family:var(--font-body); font-weight:600; font-size:0.68rem; letter-spacing:0.06em; text-transform:uppercase; }
        .search-input { width:100%; padding:0.85rem 1.25rem 0.85rem 3rem; background:var(--bg-glass); border:1.5px solid var(--border); border-radius:12px; color:var(--text-primary); font-size:0.95rem; font-family:inherit; outline:none; transition:border-color 0.2s, background 0.2s; backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); }
        .search-input:focus { border-color:#1657FF; }
        .search-input::placeholder { color:var(--text-muted); }
        .sort-select { padding:0.65rem 1.2rem; background:var(--bg-glass); border:1.5px solid var(--border); border-radius:999px; color:var(--text-secondary); font-family:inherit; font-size:0.85rem; outline:none; cursor:pointer; }
        .sort-select:focus { border-color:#1657FF; }
      `}</style>

      {/* HERO — brand navy */}
      <section style={{ background:'linear-gradient(180deg,#0A1931 0%,#0F2342 55%,#0A1931 100%)', position:'relative', overflow:'hidden', padding:'5rem 1.5rem 4rem' }}>
        <div className="grid-decoration" style={{ opacity: 0.85 }} />
        <div style={{ position:'absolute', right:'-4%', top:'6%', width:'40%', height:'88%', opacity:0.07, pointerEvents:'none', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <svg viewBox="0 0 100 72" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ maxWidth: 460 }}><path d="M6 8 L32 62 L58 8" stroke="#1657FF" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"/><path d="M58 8 H90 V46 C90 58 82 66 70 66" stroke="#20E3B2" strokeWidth="11" strokeLinecap="round" fill="none"/><circle cx="6" cy="8" r="6.5" fill="#FDB94E"/><circle cx="70" cy="66" r="6.5" fill="#FDB94E"/></svg>
        </div>
        <div style={{ maxWidth:'1280px', margin:'0 auto', position:'relative', zIndex:1, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'4rem', alignItems:'center' }}>
          <div>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem', padding:'0.35rem 1rem', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.10)', borderRadius:'999px', marginBottom:'1.5rem' }}>
              <span style={{ width:7, height:7, background:'#20E3B2', borderRadius:'50%', boxShadow:'0 0 10px rgba(32,227,178,0.6)' }} />
              <span style={{ fontFamily:'var(--font-body)', fontWeight:600, fontSize:'0.7rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'#9BB0D6' }}>Professional IT Services — Lagos</span>
            </div>
            <h1 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'clamp(2.2rem,5vw,3.8rem)', color:'#fff', margin:'0 0 1rem', lineHeight:0.95 }}>
              Expert tech services<br />
              <span style={{ background:'linear-gradient(135deg,#20E3B2,#7DD8FF)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>delivered fast</span>
            </h1>
            <p style={{ color:'#9BB0D6', fontSize:'1rem', lineHeight:1.75, margin:'0 0 2rem', maxWidth:'480px' }}>
              From same-day repairs to full IT infrastructure — certified technicians, fair pricing, no corporate runaround.
            </p>
            <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap' }}>
              <button onClick={() => document.getElementById('services-grid')?.scrollIntoView({ behavior:'smooth' })} className="store-btn store-btn-cyan">Browse services</button>
              <a href={MAIL} className="store-btn store-btn-ghost" style={{ color:'#fff', borderColor:'rgba(255,255,255,0.18)' }}><MailIcon /> Request custom service</a>
            </div>
          </div>
          <div className="glass" style={{ borderRadius:'20px', padding:'2rem', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:'3px', background:'linear-gradient(90deg,#1657FF,#20E3B2)' }} />
            <div style={{ fontFamily:'var(--font-body)', fontWeight:700, fontSize:'0.72rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', marginBottom:'1.2rem' }}>Most requested</div>
            {[
              { name:'Laptop & Desktop Repair', price:'From ₦15,000', color:'#1657FF' },
              { name:'Monthly IT Support Plan', price:'₦45,000/mo', color:'#20E3B2' },
              { name:'Office Network Setup', price:'Get quote', color:'#FDB94E' },
              { name:'CCTV Installation', price:'From ₦180,000', color:'#1657FF' },
            ].map((item, i) => (
              <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.75rem 0', borderBottom:i < 3 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
                  <span style={{ width:8, height:8, borderRadius:'50%', background:item.color, flexShrink:0, boxShadow:`0 0 10px ${item.color}55` }} />
                  <span style={{ fontFamily:'var(--font-display)', fontWeight:600, fontSize:'0.92rem', color:'#fff' }}>{item.name}</span>
                </div>
                <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.80rem', color:item.color, fontWeight:700, whiteSpace:'nowrap' }}>{item.price}</span>
              </div>
            ))}
            <div style={{ marginTop:'1.2rem', display:'flex', gap:'0.5rem' }}>
              {[
                { val:'1,200+', label:'Repairs', color:'#1657FF' },
                { val:'24hr', label:'Response', color:'#20E3B2' },
                { val:'97%', label:'Satisfaction', color:'#FDB94E' },
              ].map(s => (
                <div key={s.label} style={{ flex:1, padding:'0.6rem', background:`${s.color}12`, border:`1px solid ${s.color}22`, borderRadius:'10px', textAlign:'center' }}>
                  <div style={{ fontFamily:'var(--font-mono)', fontWeight:700, fontSize:'1.05rem', color:s.color }}>{s.val}</div>
                  <div style={{ fontFamily:'var(--font-body)', fontSize:'0.68rem', color:'var(--text-muted)', letterSpacing:'0.06em', textTransform:'uppercase' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div style={{ background:'#0d1424', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div style={{ maxWidth:'1280px', margin:'0 auto', padding:'1.25rem 1.5rem', display:'flex', gap:'2rem', flexWrap:'wrap', justifyContent:'center', alignItems:'center' }}>
          {[
            { icon:'🔧', label:'Certified Technicians' },
            { icon:'✅', label:'Warranty on All Repairs' },
            { icon:'⚡', label:'Same-Day Service' },
            { icon:'💬', label:'WhatsApp Support' },
            { icon:'🇳🇬', label:'Lagos Based' },
          ].map(b => (
            <div key={b.label} style={{ display:'flex', alignItems:'center', gap:'0.4rem' }}>
              <span style={{ fontSize:'0.9rem' }}>{b.icon}</span>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:600, fontSize:'0.78rem', letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-muted)' }}>{b.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div id="services-grid" style={{ maxWidth:'1280px', margin:'0 auto', padding:'3rem 1.5rem 1.5rem' }}>
        <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap', alignItems:'center', marginBottom:'1.5rem' }}>
          <div style={{ flex:1, minWidth:'240px', position:'relative' }}>
            <svg style={{ position:'absolute', left:'1rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input type="text" placeholder="Search services..." value={search} onChange={e => setSearch(e.target.value)} className="search-input" />
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
            <option value="default">Sort: Default</option>
            <option value="name-asc">Name: A → Z</option>
            <option value="name-desc">Name: Z → A</option>
          </select>
        </div>

        <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap', marginBottom:'2.5rem' }}>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`cat-btn ${activeCategory === cat.id ? 'active' : ''}`}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:600, fontSize:'0.8rem', letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--text-muted)', marginBottom:'1.5rem' }}>
          {filtered.length} service{filtered.length !== 1 ? 's' : ''} available
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))', gap:'1.25rem', marginBottom:'5rem' }}>
          {filtered.map(service => (
            <div key={service.id} className="service-card">
              <div style={{ height:'3px', background:'linear-gradient(90deg,#1657FF,transparent)' }} />
              <div style={{ padding:'1.5rem', flex:1, display:'flex', flexDirection:'column', gap:'1rem' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                  <div className="card-icon" style={{ color:'#1657FF' }}>
                    {serviceIcons[service.icon] || <span style={{ fontSize:'1.8rem' }}>🔧</span>}
                  </div>
                  <span className="trust-badge" style={{ background:'rgba(22,87,255,0.12)', color:'#1657FF', border:'1px solid rgba(22,87,255,0.22)' }}>
                    {service.duration}
                  </span>
                </div>
                <div style={{ flex:1 }}>
                  <h3 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:'1.2rem', color:'var(--text-primary)', margin:'0 0 0.5rem', textTransform:'uppercase', lineHeight:1.1 }}>{service.name}</h3>
                  <p style={{ color:'var(--text-muted)', fontSize:'0.85rem', lineHeight:1.7, margin:0 }}>{service.shortDescription}</p>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:'0.4rem' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:'0.78rem', color:'var(--text-muted)', letterSpacing:'0.05em' }}>Turnaround: {service.duration}</span>
                </div>
                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:'1.2rem', color:'var(--text-primary)' }}>{service.price}</span>
                <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
                  <a href={serviceInquiryUrl(service.name)} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-cyan" style={{ flex:1, justifyContent:'center', fontSize:'0.78rem', padding:'0.55rem 0.75rem' }}>
                    Book Now
                  </a>
                  <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-wa" style={{ flex:1, justifyContent:'center', fontSize:'0.78rem', padding:'0.55rem 0.75rem' }}>
                    <WaIcon /> WhatsApp
                  </a>
                  <a href={MAIL} className="store-btn store-btn-ghost" style={{ justifyContent:'center', fontSize:'0.78rem', padding:'0.55rem 0.9rem' }}>
                    <MailIcon />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <section style={{ borderRadius:'20px', overflow:'hidden', background:'linear-gradient(135deg,#0A1931,#0F2342)', border:'1px solid rgba(255,255,255,0.08)', position:'relative', marginBottom:'3rem' }}>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 20% 50%,rgba(22,87,255,0.14),transparent 60%), radial-gradient(ellipse at 80% 50%,rgba(32,227,178,0.10),transparent 60%)' }} />
          <div style={{ position:'absolute', top:0, left:0, right:0, height:'3px', background:'linear-gradient(90deg,#1657FF,#20E3B2)' }} />
          <div style={{ position:'relative', zIndex:1, padding:'4rem 2rem', textAlign:'center' }}>
            <h2 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:'clamp(2rem,4vw,3.5rem)', textTransform:'uppercase', color:'#fff', margin:'0 0 0.75rem', lineHeight:1 }}>
              Need a Custom IT Solution?
            </h2>
            <p style={{ color:'#9BB0D6', margin:'0 auto 2.5rem', fontSize:'1rem', maxWidth:'500px', lineHeight:1.8 }}>
              Tell us what your business needs and our team will recommend the right solution — built specifically for you.
            </p>
            <div style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap' }}>
              <a href={MAIL} className="store-btn store-btn-mail" style={{ fontSize:'0.95rem', padding:'0.85rem 2rem' }}>
                <MailIcon /> Request a Quote
              </a>
              <a href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-wa" style={{ fontSize:'0.95rem', padding:'0.85rem 2rem' }}>
                <WaIcon /> Talk to an Expert
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
