import { useState, useEffect, useRef } from 'react'
import { generalInquiryUrl } from '../lib/whatsapp'

const MAIL = 'mailto:Vijoshconsults@gmail.com'
const WA = generalInquiryUrl()

const WaIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
const MailIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
const CartIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>

// ─── CAROUSEL DEALS ───────────────────────────────────────────────────────────
const deals = [
  { id:1, name:'Intel Core i9-13900K Processor', tag:'🔥 Best Deal', price:'₦285,000', old:'₦340,000', discount:'-16%', color:'#06c2d6', emoji:'🖥️' },
  { id:2, name:'ASUS ROG 27" Gaming Monitor 165Hz', tag:'⚡ Flash Sale', price:'₦195,000', old:'₦240,000', discount:'-19%', color:'#a855f7', emoji:'🖥️' },
  { id:3, name:'Ubiquiti UniFi 24-Port PoE Switch', tag:'🏷️ Hot Deal', price:'₦420,000', old:'₦510,000', discount:'-18%', color:'#22c55e', emoji:'🔌' },
  { id:4, name:'Hikvision 8-Camera CCTV Kit', tag:'🔒 Security Deal', price:'₦185,000', old:'₦220,000', discount:'-16%', color:'#f97316', emoji:'📷' },
  { id:5, name:'APC 1500VA Smart UPS', tag:'⚡ Power Deal', price:'₦155,000', old:'₦190,000', discount:'-18%', color:'#06c2d6', emoji:'🔋' },
  { id:6, name:'Samsung 970 EVO 1TB NVMe SSD', tag:'💾 Storage Deal', price:'₦78,000', old:'₦95,000', discount:'-18%', color:'#a855f7', emoji:'💾' },
  { id:7, name:'Logitech MX Master 3 Mouse', tag:'🖱️ New Arrival', price:'₦42,000', old:'₦52,000', discount:'-19%', color:'#22c55e', emoji:'🖱️' },
  { id:8, name:'HP LaserJet Pro M404dn Printer', tag:'🖨️ Office Deal', price:'₦145,000', old:'₦175,000', discount:'-17%', color:'#f97316', emoji:'🖨️' },
]

// ─── ALL NAV CATEGORIES ───────────────────────────────────────────────────────
const navCats = [
  { id:'computers', label:'Computers', emoji:'🖥️' },
  { id:'laptops', label:'Laptops', emoji:'💻' },
  { id:'components', label:'Components', emoji:'⚙️' },
  { id:'networking', label:'Networking', emoji:'🌐' },
  { id:'servers', label:'Servers & Storage', emoji:'🗄️' },
  { id:'printers', label:'Printers & Scanners', emoji:'🖨️' },
  { id:'power', label:'Power Solutions', emoji:'🔋' },
  { id:'security', label:'CCTV & Security', emoji:'📷' },
  { id:'smarthome', label:'Smart Home & IoT', emoji:'🏠' },
  { id:'accessories', label:'Accessories', emoji:'🖱️' },
  { id:'software', label:'Software', emoji:'💿' },
  { id:'gaming', label:'Gaming', emoji:'🎮' },
  { id:'education', label:'Education Tech', emoji:'📚' },
  { id:'business', label:'Business Solutions', emoji:'🏢' },
]

// ─── CATEGORY GRID DATA ───────────────────────────────────────────────────────
const categoryGrids: Record<string, { name: string; icon: string; sub: string; color: string }[]> = {
  computers: [
    { name:'Desktop Computers', icon:'🖥️', sub:'Home & office ready', color:'#06c2d6' },
    { name:'All-in-One PCs', icon:'🖥️', sub:'Clean, compact design', color:'#a855f7' },
    { name:'Gaming PCs', icon:'🎮', sub:'Built to dominate', color:'#f97316' },
    { name:'Custom-Built PCs', icon:'🔧', sub:'Your specs, our build', color:'#22c55e' },
    { name:'Business Workstations', icon:'💼', sub:'Pro-grade performance', color:'#06c2d6' },
    { name:'Mini PCs', icon:'📦', sub:'Tiny, powerful', color:'#a855f7' },
    { name:'Refurbished Computers', icon:'♻️', sub:'Tested & certified', color:'#f97316' },
    { name:'Thin Clients', icon:'⚡', sub:'Lightweight computing', color:'#22c55e' },
  ],
  laptops: [
    { name:'Business Laptops', icon:'💼', sub:'Reliable & professional', color:'#06c2d6' },
    { name:'Student Laptops', icon:'📚', sub:'Affordable & capable', color:'#22c55e' },
    { name:'Gaming Laptops', icon:'🎮', sub:'Power on the go', color:'#f97316' },
    { name:'Ultrabooks', icon:'✨', sub:'Thin. Light. Fast.', color:'#a855f7' },
    { name:'2-in-1 Convertibles', icon:'🔄', sub:'Laptop meets tablet', color:'#06c2d6' },
    { name:'Refurbished Laptops', icon:'♻️', sub:'Great value, tested', color:'#22c55e' },
    { name:'Laptop Accessories', icon:'🔌', sub:'Chargers, batteries & more', color:'#f97316' },
    { name:'Chromebooks', icon:'🌐', sub:'Cloud-first computing', color:'#a855f7' },
  ],
  components: [
    { name:'Processors (CPUs)', icon:'⚙️', sub:'Intel & AMD', color:'#06c2d6' },
    { name:'Motherboards', icon:'🔲', sub:'All form factors', color:'#a855f7' },
    { name:'RAM / Memory', icon:'💾', sub:'DDR4 & DDR5', color:'#22c55e' },
    { name:'Graphics Cards (GPUs)', icon:'🎨', sub:'NVIDIA & AMD', color:'#f97316' },
    { name:'SSDs & NVMe', icon:'⚡', sub:'Blazing fast storage', color:'#06c2d6' },
    { name:'Hard Drives (HDD)', icon:'💿', sub:'High capacity storage', color:'#a855f7' },
    { name:'Power Supply Units', icon:'🔌', sub:'Modular & standard', color:'#22c55e' },
    { name:'Cooling Systems', icon:'❄️', sub:'Air & liquid cooling', color:'#f97316' },
  ],
  networking: [
    { name:'Wireless Routers', icon:'📡', sub:'Fast home & office WiFi', color:'#06c2d6' },
    { name:'Access Points', icon:'🔗', sub:'Wide coverage APs', color:'#22c55e' },
    { name:'Managed Switches', icon:'🔀', sub:'Enterprise grade', color:'#a855f7' },
    { name:'PoE Switches', icon:'⚡', sub:'Power over Ethernet', color:'#f97316' },
    { name:'Firewalls', icon:'🛡️', sub:'Network security', color:'#06c2d6' },
    { name:'Fiber Optic Equipment', icon:'🔆', sub:'High speed fiber', color:'#22c55e' },
    { name:'Network Cabinets', icon:'🗄️', sub:'Rack & wall mount', color:'#a855f7' },
    { name:'Ethernet & Cables', icon:'🔌', sub:'Cat5e, Cat6, Cat6A', color:'#f97316' },
  ],
  servers: [
    { name:'Rack Servers', icon:'🗄️', sub:'Enterprise performance', color:'#06c2d6' },
    { name:'Tower Servers', icon:'🏢', sub:'SMB & branch office', color:'#a855f7' },
    { name:'NAS Storage', icon:'💾', sub:'Network attached storage', color:'#22c55e' },
    { name:'Server Racks', icon:'📦', sub:'All sizes & depths', color:'#f97316' },
    { name:'Backup Solutions', icon:'🔁', sub:'Automated data backup', color:'#06c2d6' },
    { name:'KVM Switches', icon:'🖥️', sub:'Multi-server control', color:'#a855f7' },
    { name:'Enterprise Storage', icon:'🗃️', sub:'SAN & SAS systems', color:'#22c55e' },
    { name:'Blade Servers', icon:'⚡', sub:'High density compute', color:'#f97316' },
  ],
  printers: [
    { name:'Laser Printers', icon:'🖨️', sub:'Fast & professional', color:'#06c2d6' },
    { name:'Inkjet Printers', icon:'🖨️', sub:'Photo & document quality', color:'#a855f7' },
    { name:'Thermal Printers', icon:'🧾', sub:'Receipts & labels', color:'#22c55e' },
    { name:'Multifunction Printers', icon:'📄', sub:'Print, scan & copy', color:'#f97316' },
    { name:'Barcode Printers', icon:'📊', sub:'Inventory & retail', color:'#06c2d6' },
    { name:'Document Scanners', icon:'📷', sub:'High-speed scanning', color:'#a855f7' },
    { name:'Label Printers', icon:'🏷️', sub:'Shipping & office', color:'#22c55e' },
    { name:'Printer Consumables', icon:'🖊️', sub:'Ink, toner & paper', color:'#f97316' },
  ],
  power: [
    { name:'UPS Systems', icon:'🔋', sub:'Uninterrupted power', color:'#06c2d6' },
    { name:'Inverters', icon:'⚡', sub:'Home & office backup', color:'#a855f7' },
    { name:'Solar Backup Systems', icon:'☀️', sub:'Clean energy storage', color:'#22c55e' },
    { name:'Voltage Stabilizers', icon:'📊', sub:'Protect your equipment', color:'#f97316' },
    { name:'Surge Protectors', icon:'🛡️', sub:'Spike & surge guard', color:'#06c2d6' },
    { name:'Power Distribution', icon:'🔌', sub:'PDUs for server rooms', color:'#a855f7' },
    { name:'Power Banks (Laptop)', icon:'📱', sub:'High capacity mobile', color:'#22c55e' },
    { name:'Backup Batteries', icon:'🔋', sub:'Replacement cells', color:'#f97316' },
  ],
  security: [
    { name:'IP Cameras', icon:'📷', sub:'Smart surveillance', color:'#06c2d6' },
    { name:'CCTV Kits', icon:'📹', sub:'Complete systems', color:'#f97316' },
    { name:'NVR / DVR Systems', icon:'🎥', sub:'Recording & playback', color:'#a855f7' },
    { name:'Biometric Systems', icon:'👆', sub:'Fingerprint & face ID', color:'#22c55e' },
    { name:'Access Control', icon:'🔐', sub:'Door & gate control', color:'#06c2d6' },
    { name:'Smart Locks', icon:'🔒', sub:'Keyless entry', color:'#f97316' },
    { name:'Alarm Systems', icon:'🚨', sub:'Intruder detection', color:'#a855f7' },
    { name:'Motion Sensors', icon:'👁️', sub:'Perimeter security', color:'#22c55e' },
  ],
  smarthome: [
    { name:'Smart Bulbs', icon:'💡', sub:'Colour & dimmable', color:'#f97316' },
    { name:'Smart Switches', icon:'🔲', sub:'Remote control power', color:'#06c2d6' },
    { name:'Smart Plugs', icon:'🔌', sub:'Energy monitoring', color:'#22c55e' },
    { name:'Smart Cameras', icon:'📷', sub:'Home monitoring', color:'#a855f7' },
    { name:'Smart Door Locks', icon:'🔒', sub:'Fingerprint & app', color:'#06c2d6' },
    { name:'Home Automation Hubs', icon:'🏠', sub:'Control everything', color:'#f97316' },
    { name:'Smart Energy Monitors', icon:'📊', sub:'Track your usage', color:'#22c55e' },
    { name:'Smart Sensors', icon:'🌡️', sub:'Temperature, motion, air', color:'#a855f7' },
  ],
  accessories: [
    { name:'Monitors', icon:'🖥️', sub:'Full HD to 4K', color:'#06c2d6' },
    { name:'Keyboards', icon:'⌨️', sub:'Mechanical & membrane', color:'#a855f7' },
    { name:'Mice', icon:'🖱️', sub:'Wired & wireless', color:'#22c55e' },
    { name:'Webcams', icon:'📷', sub:'HD & 4K video', color:'#f97316' },
    { name:'Headsets', icon:'🎧', sub:'Noise cancelling', color:'#06c2d6' },
    { name:'Docking Stations', icon:'🔌', sub:'Expand your laptop', color:'#a855f7' },
    { name:'External Storage', icon:'💾', sub:'SSD & HDD portable', color:'#22c55e' },
    { name:'Cables & Adapters', icon:'🔗', sub:'HDMI, USB, DisplayPort', color:'#f97316' },
  ],
  software: [
    { name:'Operating Systems', icon:'💿', sub:'Windows & Linux', color:'#06c2d6' },
    { name:'Antivirus & Security', icon:'🛡️', sub:'Protect every device', color:'#f97316' },
    { name:'Office Suites', icon:'📋', sub:'Microsoft & alternatives', color:'#a855f7' },
    { name:'Accounting Software', icon:'💰', sub:'QuickBooks & more', color:'#22c55e' },
    { name:'ERP Solutions', icon:'🏢', sub:'End-to-end business', color:'#06c2d6' },
    { name:'Design Software', icon:'🎨', sub:'Adobe & open source', color:'#f97316' },
    { name:'Cloud Subscriptions', icon:'☁️', sub:'Microsoft 365 & more', color:'#a855f7' },
    { name:'Backup Software', icon:'🔁', sub:'Automated protection', color:'#22c55e' },
  ],
  gaming: [
    { name:'Gaming PCs', icon:'🖥️', sub:'RTX-powered rigs', color:'#f97316' },
    { name:'Gaming Laptops', icon:'💻', sub:'Portable powerhouses', color:'#a855f7' },
    { name:'Gaming Monitors', icon:'🖥️', sub:'144Hz to 240Hz', color:'#06c2d6' },
    { name:'Gaming Keyboards', icon:'⌨️', sub:'Mechanical & RGB', color:'#f97316' },
    { name:'Gaming Mice', icon:'🖱️', sub:'Precision & speed', color:'#22c55e' },
    { name:'Gaming Headsets', icon:'🎧', sub:'Surround sound', color:'#a855f7' },
    { name:'Capture Cards', icon:'🎥', sub:'Stream like a pro', color:'#06c2d6' },
    { name:'Streaming Equipment', icon:'🎙️', sub:'Mic, lights & more', color:'#f97316' },
  ],
  education: [
    { name:'Classroom Projectors', icon:'📽️', sub:'Bright & clear display', color:'#06c2d6' },
    { name:'Interactive Boards', icon:'📱', sub:'Touch & collaborate', color:'#a855f7' },
    { name:'Computer Lab Equipment', icon:'🖥️', sub:'Full lab setups', color:'#22c55e' },
    { name:'Digital Learning Devices', icon:'📚', sub:'Tablets & e-readers', color:'#f97316' },
    { name:'School Management Systems', icon:'🏫', sub:'Custom software', color:'#06c2d6' },
    { name:'Educational Software', icon:'💿', sub:'Licensed & affordable', color:'#a855f7' },
    { name:'Smart Classroom Solutions', icon:'✨', sub:'Complete setups', color:'#22c55e' },
    { name:'Video Conferencing', icon:'📹', sub:'Zoom & Teams ready', color:'#f97316' },
  ],
  business: [
    { name:'Network Installation', icon:'🌐', sub:'End-to-end setup', color:'#06c2d6' },
    { name:'Server Deployment', icon:'🗄️', sub:'Rack, config & manage', color:'#a855f7' },
    { name:'CCTV Installation', icon:'📷', sub:'Supply & install', color:'#f97316' },
    { name:'Structured Cabling', icon:'🔌', sub:'Cat6 & fiber runs', color:'#22c55e' },
    { name:'Cloud Solutions', icon:'☁️', sub:'Azure, AWS & more', color:'#06c2d6' },
    { name:'Managed IT Services', icon:'🛠️', sub:'Monthly support plans', color:'#a855f7' },
    { name:'IT Consultancy', icon:'💡', sub:'Strategy & planning', color:'#22c55e' },
    { name:'Disaster Recovery', icon:'🔁', sub:'Backup & continuity', color:'#f97316' },
  ],
}

function Carousel() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!paused) {
      timerRef.current = setInterval(() => setCurrent(c => (c + 1) % deals.length), 3000)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [paused])

  const prev = () => { setCurrent(c => (c - 1 + deals.length) % deals.length) }
  const next = () => { setCurrent(c => (c + 1) % deals.length) }

  const visible = [
    deals[(current) % deals.length],
    deals[(current + 1) % deals.length],
    deals[(current + 2) % deals.length],
  ]

  return (
    <section style={{ background: '#0a0e1a', borderBottom: '1px solid #1a2d4a', padding: '2.5rem 1.5rem' }}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1.2rem' }}>🔥</span>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.6rem', textTransform: 'uppercase', color: '#dde5f5', margin: 0 }}>Best Deals</h2>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#f97316', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', padding: '0.2rem 0.6rem', borderRadius: '999px' }}>Limited Time</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={prev} style={{ width: 36, height: 36, borderRadius: '50%', background: '#0f1829', border: '1px solid #1a2d4a', color: '#dde5f5', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#06c2d6'; e.currentTarget.style.color = '#06c2d6' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#1a2d4a'; e.currentTarget.style.color = '#dde5f5' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button onClick={next} style={{ width: 36, height: 36, borderRadius: '50%', background: '#0f1829', border: '1px solid #1a2d4a', color: '#dde5f5', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#06c2d6'; e.currentTarget.style.color = '#06c2d6' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#1a2d4a'; e.currentTarget.style.color = '#dde5f5' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          {visible.map((deal, i) => (
            <div key={`${deal.id}-${i}`} style={{ background: 'linear-gradient(135deg,#0f1829,#131f35)', border: `1px solid ${deal.color}25`, borderRadius: '16px', padding: '1.5rem', position: 'relative', overflow: 'hidden', transition: 'all 0.3s ease', cursor: 'pointer' }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 16px 48px ${deal.color}20` }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg,${deal.color},transparent)` }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontSize: '2.5rem' }}>{deal.emoji}</span>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: deal.color, background: `${deal.color}12`, border: `1px solid ${deal.color}30`, padding: '0.2rem 0.6rem', borderRadius: '999px' }}>{deal.tag}</span>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '0.85rem', color: '#22c55e', background: 'rgba(34,197,94,0.1)', padding: '0.15rem 0.5rem', borderRadius: '999px' }}>{deal.discount}</span>
                </div>
              </div>
              <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.05rem', color: '#dde5f5', margin: '0 0 0.75rem', lineHeight: 1.3 }}>{deal.name}</h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1rem' }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.3rem', color: deal.color }}>{deal.price}</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem', color: '#3a5070', textDecoration: 'line-through' }}>{deal.old}</span>
              </div>
              <a href={WA} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', padding: '0.55rem 1rem', borderRadius: '999px', background: `linear-gradient(135deg,${deal.color},${deal.color}99)`, color: 'white', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.06em', textTransform: 'uppercase', textDecoration: 'none', transition: 'all 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.85' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}>
                <CartIcon /> Order Now
              </a>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', marginTop: '1.25rem' }}>
          {deals.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 24 : 8, height: 8, borderRadius: '999px', background: i === current ? '#06c2d6' : '#1a2d4a', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease', padding: 0 }} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Products() {
  const [activeNav, setActiveNav] = useState('computers')
  const [search, setSearch] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const currentCats = categoryGrids[activeNav] || []
  const filtered = search.trim()
    ? Object.entries(categoryGrids).flatMap(([, cats]) => cats).filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) || c.sub.toLowerCase().includes(search.toLowerCase()))
    : currentCats

  return (
    <div style={{ background: '#070b12', minHeight: '100vh' }}>
      <style>{`
        .s-btn { display:inline-flex; align-items:center; gap:0.4rem; padding:0.65rem 1.4rem; border-radius:999px; font-family:'Barlow Condensed',sans-serif; font-weight:700; font-size:0.85rem; letter-spacing:0.05em; text-transform:uppercase; text-decoration:none; cursor:pointer; border:none; transition:all 0.25s ease; }
        .s-btn-cyan { background:linear-gradient(135deg,#06c2d6,#0891b2); color:white; box-shadow:0 4px 20px rgba(6,194,214,0.3); }
        .s-btn-cyan:hover { transform:translateY(-2px); box-shadow:0 8px 30px rgba(6,194,214,0.5); }
        .s-btn-wa { background:linear-gradient(135deg,#25d366,#128c5e); color:white; }
        .s-btn-wa:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(37,211,102,0.4); }
        .s-btn-mail { background:linear-gradient(135deg,#6366f1,#4f46e5); color:white; }
        .s-btn-mail:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(99,102,241,0.4); }
        .s-btn-ghost { background:transparent; color:#dde5f5; border:1.5px solid #1a2d4a; }
        .s-btn-ghost:hover { border-color:#06c2d6; color:#06c2d6; transform:translateY(-2px); }
        .nav-tab { display:flex; align-items:center; gap:0.4rem; padding:0.55rem 1rem; border-radius:10px; font-family:'Barlow Condensed',sans-serif; font-weight:600; font-size:0.82rem; letter-spacing:0.06em; text-transform:uppercase; cursor:pointer; border:1px solid transparent; background:transparent; color:#5a7090; white-space:nowrap; transition:all 0.2s ease; }
        .nav-tab:hover { color:#dde5f5; background:rgba(255,255,255,0.04); }
        .nav-tab.active { background:rgba(6,194,214,0.1); border-color:rgba(6,194,214,0.3); color:#06c2d6; }
        .cat-card { background:#0f1829; border:1px solid #1a2d4a; border-radius:14px; padding:1.25rem; cursor:pointer; transition:all 0.28s ease; position:relative; overflow:hidden; }
        .cat-card:hover { transform:translateY(-5px); box-shadow:0 20px 50px rgba(0,0,0,0.4); }
        .cat-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:var(--card-color,#06c2d6); opacity:0; transition:opacity 0.2s; }
        .cat-card:hover::before { opacity:1; }
        .promo-card { border-radius:16px; padding:2rem; display:flex; align-items:center; justify-content:space-between; gap:1.5rem; transition:all 0.28s ease; cursor:pointer; }
        .promo-card:hover { transform:translateY(-4px); }
        .search-wrap input { width:100%; padding:0.9rem 1.25rem 0.9rem 3rem; background:#0f1829; border:1.5px solid #1a2d4a; border-radius:999px; color:#dde5f5; font-size:0.95rem; font-family:inherit; outline:none; transition:border-color 0.2s,box-shadow 0.2s; }
        .search-wrap input:focus { border-color:#06c2d6; box-shadow:0 0 0 3px rgba(6,194,214,0.1); }
        .search-wrap input::placeholder { color:#3a5070; }
        @media (max-width:768px) {
          .nav-tabs-scroll { overflow-x:auto; -webkit-overflow-scrolling:touch; }
          .nav-tabs-scroll::-webkit-scrollbar { display:none; }
          .promo-grid { grid-template-columns:1fr !important; }
        }
      `}</style>

      {/* ── HERO ── */}
      <section style={{ background:'linear-gradient(135deg,#070b12 0%,#0d1424 60%,#0a0f1e 100%)', position:'relative', overflow:'hidden', padding:'4.5rem 1.5rem 3.5rem' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 25% 50%,rgba(6,194,214,0.07),transparent 55%), radial-gradient(ellipse at 75% 30%,rgba(99,102,241,0.07),transparent 55%)' }} />
        <div style={{ maxWidth:'1280px', margin:'0 auto', position:'relative', zIndex:1, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'3rem', alignItems:'center' }}>
          <div>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem', padding:'0.3rem 1rem', background:'rgba(6,194,214,0.08)', border:'1px solid rgba(6,194,214,0.2)', borderRadius:'999px', marginBottom:'1.25rem' }}>
              <div style={{ width:7, height:7, background:'#06c2d6', borderRadius:'50%' }} />
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:600, fontSize:'0.7rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'#06c2d6' }}>Lagos's Premier ICT Store</span>
            </div>
            <h1 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:'clamp(2.2rem,5vw,4rem)', textTransform:'uppercase', color:'#dde5f5', margin:'0 0 1rem', lineHeight:1 }}>
              Find Devices<br />
              <span style={{ background:'linear-gradient(135deg,#06c2d6,#6366f1)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>That Are Right For You</span>
            </h1>
            <p style={{ color:'#8aa2c0', fontSize:'1rem', lineHeight:1.8, margin:'0 0 2rem', maxWidth:'440px' }}>
              Shop the latest and top-tier tech — computers, networking, security, smart home, and business solutions — all in one place.
            </p>
            <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap' }}>
              <button onClick={() => document.getElementById('store-body')?.scrollIntoView({ behavior:'smooth' })} className="s-btn s-btn-cyan">
                <CartIcon /> Shop Now
              </button>
              <a href={MAIL} className="s-btn s-btn-mail"><MailIcon /> Request Quote</a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="s-btn s-btn-wa"><WaIcon /> WhatsApp</a>
            </div>
          </div>

          {/* floating product emojis */}
          <div style={{ position:'relative', height:'260px', display:'flex', alignItems:'center', justifyContent:'center' }}>
            {[
              { e:'🖥️', top:'5%', left:'10%', size:56 },
              { e:'💻', top:'0%', right:'15%', size:52 },
              { e:'📡', bottom:'10%', left:'5%', size:44 },
              { e:'📷', top:'30%', right:'5%', size:44 },
              { e:'🎮', bottom:'5%', right:'20%', size:48 },
              { e:'🔋', bottom:'0%', left:'35%', size:40 },
              { e:'🖨️', top:'10%', left:'40%', size:42 },
            ].map((item, i) => (
              <div key={i} style={{ position:'absolute', fontSize:item.size, top:item.top, left:(item as any).left, right:(item as any).right, bottom:(item as any).bottom, filter:'drop-shadow(0 8px 24px rgba(6,194,214,0.2))', animation:`float${i % 3} ${3 + i * 0.4}s ease-in-out infinite alternate` }}>
                {item.e}
              </div>
            ))}
            <div style={{ background:'linear-gradient(135deg,rgba(6,194,214,0.08),rgba(99,102,241,0.08))', border:'1px solid rgba(6,194,214,0.15)', borderRadius:'20px', padding:'1.5rem 2rem', textAlign:'center', backdropFilter:'blur(10px)' }}>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:'2rem', color:'#06c2d6' }}>500+</div>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:'0.8rem', color:'#5a7090', textTransform:'uppercase', letterSpacing:'0.1em' }}>Products & Services</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CAROUSEL ── */}
      <Carousel />

      {/* ── PROMO BANNERS ── */}
      <div style={{ maxWidth:'1280px', margin:'0 auto', padding:'2.5rem 1.5rem 0' }}>
        <div className="promo-grid" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
          <div className="promo-card" style={{ background:'linear-gradient(135deg,#0f1829,#0d1e30)', border:'1px solid rgba(6,194,214,0.15)' }}>
            <div>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:'1.6rem', textTransform:'uppercase', color:'#dde5f5', lineHeight:1, marginBottom:'0.5rem' }}>New Arrivals</div>
              <div style={{ color:'#5a7090', fontSize:'0.85rem', marginBottom:'1rem' }}>Latest tech just landed</div>
              <a href={WA} target="_blank" rel="noopener noreferrer" style={{ display:'inline-flex', alignItems:'center', gap:'0.35rem', color:'#06c2d6', fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:'0.85rem', textTransform:'uppercase', textDecoration:'none', letterSpacing:'0.06em' }}>
                Shop Now <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
            <span style={{ fontSize:'3.5rem' }}>✨</span>
          </div>
          <div className="promo-card" style={{ background:'linear-gradient(135deg,#1a0f0a,#2d1508)', border:'1px solid rgba(249,115,22,0.15)' }}>
            <div>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:'1.6rem', textTransform:'uppercase', color:'#dde5f5', lineHeight:1, marginBottom:'0.5rem' }}>Clearance Sale</div>
              <div style={{ color:'#5a7090', fontSize:'0.85rem', marginBottom:'1rem' }}>Limited stock, huge savings</div>
              <a href={WA} target="_blank" rel="noopener noreferrer" style={{ display:'inline-flex', alignItems:'center', gap:'0.35rem', color:'#f97316', fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:'0.85rem', textTransform:'uppercase', textDecoration:'none', letterSpacing:'0.06em' }}>
                Shop Now <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
            <span style={{ fontSize:'3.5rem' }}>🏷️</span>
          </div>
        </div>
      </div>

      {/* ── MAIN STORE BODY ── */}
      <div id="store-body" style={{ maxWidth:'1280px', margin:'0 auto', padding:'3rem 1.5rem 5rem' }}>

        {/* Search */}
        <div className="search-wrap" style={{ position:'relative', marginBottom:'2rem' }}>
          <svg style={{ position:'absolute', left:'1.1rem', top:'50%', transform:'translateY(-50%)', color:'#3a5070', pointerEvents:'none' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input type="text" placeholder="Search products, components, services..." value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)} />
          {search && (
            <button onClick={() => setSearch('')} style={{ position:'absolute', right:'1rem', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'#5a7090', cursor:'pointer', fontSize:'1.2rem' }}>×</button>
          )}
        </div>

        {/* Nav tabs */}
        {!search && (
          <div className="nav-tabs-scroll" style={{ marginBottom:'2rem' }}>
            <div style={{ display:'flex', gap:'0.4rem', paddingBottom:'0.5rem', width:'max-content' }}>
              {navCats.map(cat => (
                <button key={cat.id} className={`nav-tab ${activeNav === cat.id ? 'active' : ''}`} onClick={() => setActiveNav(cat.id)}>
                  <span>{cat.emoji}</span> {cat.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Section title */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem', flexWrap:'wrap', gap:'0.75rem' }}>
          <h2 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:'1.5rem', textTransform:'uppercase', color:'#dde5f5', margin:0 }}>
            {search ? `Search Results (${filtered.length})` : navCats.find(c => c.id === activeNav)?.label}
          </h2>
          <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="s-btn s-btn-wa" style={{ padding:'0.45rem 1rem', fontSize:'0.78rem' }}><WaIcon /> WhatsApp</a>
            <a href={MAIL} className="s-btn s-btn-mail" style={{ padding:'0.45rem 1rem', fontSize:'0.78rem' }}><MailIcon /> Email</a>
          </div>
        </div>

        {/* Category grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:'1rem', marginBottom:'4rem' }}>
          {filtered.map((cat, i) => (
            <div key={i} className="cat-card" style={{ '--card-color': cat.color } as React.CSSProperties}
              onClick={() => { window.open(WA, '_blank') }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = `${cat.color}40`; el.style.boxShadow = `0 16px 48px ${cat.color}15` }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = '#1a2d4a'; el.style.boxShadow = 'none' }}>
              <div style={{ fontSize:'2rem', marginBottom:'0.75rem' }}>{cat.icon}</div>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:'1.05rem', color:'#dde5f5', textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:'0.3rem' }}>{cat.name}</div>
              <div style={{ color:'#5a7090', fontSize:'0.8rem', marginBottom:'0.9rem' }}>{cat.sub}</div>
              <div style={{ display:'flex', alignItems:'center', gap:'0.3rem', color:cat.color, fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:'0.78rem', textTransform:'uppercase', letterSpacing:'0.06em' }}>
                Enquire <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div style={{ background:'#0d1424', border:'1px solid #1a2d4a', borderRadius:'16px', padding:'1.5rem 2rem', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:'1.5rem', marginBottom:'3rem' }}>
          {[
            { icon:'🚚', title:'Fast Delivery', sub:'Lagos same day' },
            { icon:'✅', title:'Quality Assured', sub:'Every item tested' },
            { icon:'🔁', title:'Easy Returns', sub:'Hassle-free process' },
            { icon:'🔒', title:'Secure Payment', sub:'Bank & transfer' },
            { icon:'💬', title:'24/7 Support', sub:'WhatsApp & email' },
          ].map(b => (
            <div key={b.title} style={{ display:'flex', gap:'0.75rem', alignItems:'flex-start' }}>
              <span style={{ fontSize:'1.4rem', flexShrink:0 }}>{b.icon}</span>
              <div>
                <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:'0.9rem', color:'#dde5f5', textTransform:'uppercase', letterSpacing:'0.05em' }}>{b.title}</div>
                <div style={{ color:'#5a7090', fontSize:'0.78rem' }}>{b.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ borderRadius:'20px', overflow:'hidden', background:'linear-gradient(135deg,#0f1829,#0d1424)', border:'1px solid #1a2d4a', position:'relative' }}>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 20% 50%,rgba(6,194,214,0.07),transparent 55%), radial-gradient(ellipse at 80% 50%,rgba(99,102,241,0.07),transparent 55%)' }} />
          <div style={{ position:'absolute', top:0, left:0, right:0, height:'3px', background:'linear-gradient(90deg,#06c2d6,#6366f1)' }} />
          <div style={{ position:'relative', zIndex:1, padding:'4rem 2rem', textAlign:'center' }}>
            <h2 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:'clamp(2rem,4vw,3.5rem)', textTransform:'uppercase', color:'#dde5f5', margin:'0 0 0.75rem', lineHeight:1 }}>
              Can't Find What You Need?
            </h2>
            <p style={{ color:'#5a7090', margin:'0 auto 2.5rem', fontSize:'1rem', maxWidth:'480px', lineHeight:1.8 }}>
              We source any ICT product or build any solution you need. Tell us exactly what you're looking for and we'll handle the rest.
            </p>
            <div style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap' }}>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="s-btn s-btn-wa" style={{ fontSize:'0.95rem', padding:'0.85rem 2rem' }}>
                <WaIcon /> Chat on WhatsApp
              </a>
              <a href={MAIL} className="s-btn s-btn-mail" style={{ fontSize:'0.95rem', padding:'0.85rem 2rem' }}>
                <MailIcon /> Send an Email
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float0 { from { transform: translateY(0px) rotate(-3deg); } to { transform: translateY(-12px) rotate(3deg); } }
        @keyframes float1 { from { transform: translateY(0px) rotate(2deg); } to { transform: translateY(-16px) rotate(-2deg); } }
        @keyframes float2 { from { transform: translateY(0px) rotate(-1deg); } to { transform: translateY(-10px) rotate(4deg); } }
      `}</style>
    </div>
  )
}
