import { FormEvent, useMemo, useState } from 'react'
import { buildWhatsAppUrl, generalInquiryUrl, serviceInquiryUrl } from '../lib/whatsapp'
import { StoreSection } from '../components/StoreSection'
import { useCart } from '../context/CartContext'

const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

const MODULES = [
  { id: 'wifi', name: 'Networking & Mesh Wi-Fi', price: 120000, days: 1 },
  { id: 'cctv', name: '4-Ch CCTV Security Kit', price: 180000, days: 1 },
  { id: 'power', name: 'UPS / Inverter Backup', price: 265000, days: 1 },
  { id: 'laptops', name: 'Laptops Supply (from 1 unit)', price: 285000, days: 1 },
  { id: 'pc', name: 'Custom Workstation Build', price: 495000, days: 4 },
  { id: 'web', name: 'Business Website + WA Funnel', price: 250000, days: 7 },
  { id: 'os', name: 'OS, Security & Migration', price: 60000, days: 1 },
  { id: 'retainer', name: 'Managed IT (Monthly)', price: 80000, days: 0 },
]

const PRESETS: Record<string, { label: string; sub: string; mods: string[] }> = {
  office: { label: 'Small Office', sub: '5–15 staff', mods: ['wifi', 'cctv', 'power', 'retainer'] },
  home: { label: 'Home Office', sub: 'Remote work', mods: ['wifi', 'power', 'os'] },
  shop: { label: 'Retail / Shop', sub: 'Security + POS', mods: ['cctv', 'power', 'web'] },
  creator: { label: 'Creator Studio', sub: 'Heavy compute', mods: ['pc', 'power', 'wifi'] },
}

const CAPABILITIES = [
  { num: '01', title: 'Computers & Laptops', desc: 'Business, gaming, workstations, refurbished & bulk office supply.' },
  { num: '02', title: 'Repairs & Diagnostics', desc: 'Screens, charging ports, boards, printers — 90-day warranty.' },
  { num: '03', title: 'Data Recovery', desc: 'HDD, SSD, USB, SD & RAID arrays. No data, no charge.' },
  { num: '04', title: 'Networking & Wi-Fi', desc: 'Cat6/fiber cabling, UniFi mesh, switches, firewalls & VPNs.' },
  { num: '05', title: 'Power & Solar Backup', desc: 'UPS units, inverters, solar batteries, surge guards & PDUs.' },
  { num: '06', title: 'CCTV & Access Control', desc: 'IP cameras, NVR/DVR kits, biometric entry & smart locks.' },
  { num: '07', title: 'Software, Web & Cloud', desc: 'Business websites, portals, Microsoft 365, OS & antivirus.' },
  { num: '08', title: 'Managed IT & EdTech', desc: 'Monthly retainers, server racks, classroom labs & training.' },
]

const TRIAGE = [
  { id: 'repair', label: 'Broken screen / dead', price: 'From ₦75,000', time: 'Same Day', note: 'Free diagnostic assessment before work starts. 90-day warranty on repairs.', msg: "Hi! My device has a broken screen / won't turn on. Can we book a diagnostic?" },
  { id: 'os', label: 'Slow laptop / OS', price: 'From ₦60,000', time: 'Same Day', note: 'Clean OS install, drivers, essential software, security & file migration.', msg: 'Hi! My laptop is slow / crashing and I need an OS setup quote.' },
  { id: 'wifi', label: 'Wi-Fi keeps dropping', price: 'From ₦120,000', time: 'Half Day', note: 'Site survey, mesh Wi-Fi planning, router & switch setup + VPN.', msg: "Hi! Our Wi-Fi keeps dropping. I'd like a network setup quote." },
  { id: 'data', label: 'Lost files / dead drive', price: 'From ₦150,000', time: '1–3 Days', note: 'No data — no charge. HDD, SSD, USB, SD & RAID recovery.', msg: 'Hi! I lost important files / have a dead drive and need data recovery.' },
  { id: 'build', label: 'Custom PC build', price: 'From ₦200,000 (labor)', time: '3–5 Days', note: 'Wholesale parts sourcing, 24h burn-in test & 1-year labor warranty.', msg: 'Hi! I want to build a custom PC.' },
  { id: 'it', label: 'Business IT advice', price: '₦80,000 / hr', time: 'Ongoing', note: 'IT leadership, procurement, cybersecurity audits & priority retainers.', msg: "Hi! I'd like business IT support." },
]

const DEMO_TICKETS: Record<string, { device: string; stage: number; status: string; eta: string; note: string }> = {
  'VJ-1042': { device: 'HP EliteBook 840 G5 — Charging Port', stage: 3, status: 'Repairing', eta: 'Ready today · 5:30 PM', note: 'Faulty DC jack replaced, undergoing battery charge test.' },
  'VJ-2088': { device: '2TB WD External Drive — Recovery', stage: 2, status: 'Diagnosed', eta: 'Est. 24–48 hrs', note: 'Drive detected in lab; awaiting customer approval on recovered file list.' },
  'VJ-3110': { device: 'Custom Editing PC — Build & Burn-in', stage: 4, status: 'Ready for Pickup', eta: 'Available Mon–Sat 9–7', note: '24-hour stress test passed. Windows 11 Pro & drivers installed.' },
}

const DIRECTORIES = [
  { id: 'repair', label: '01 · Computer Repair', short: 'Same Day', title: 'Computer Repair', desc: 'From screen replacements and keyboard repairs to motherboard-level diagnostics, fixed right the first time with quality spare parts.', price: 'From ₦75,000', time: 'Same Day', war: '90-day repair warranty', guar: 'Free diagnostic assessment' },
  { id: 'network', label: '02 · Network & WiFi Setup', short: 'Half Day', title: 'Network & WiFi Setup', desc: 'Wired and wireless networks for homes & offices, including mesh Wi-Fi, VLANs, switches, VPN setup & documentation.', price: 'From ₦120,000', time: 'Half Day', war: 'Post-install support', guar: 'Site survey included' },
  { id: 'data', label: '03 · Data Recovery', short: '1–3 Days', title: 'Data Recovery', desc: 'Recovery from failed HDDs, SSDs, USB drives, SD cards & RAID arrays — transferred securely onto fresh storage.', price: 'From ₦150,000', time: '1–3 Days', war: 'Verified file handover', guar: 'No data — no charge' },
  { id: 'build', label: '04 · Custom PC Build', short: '3–5 Days', title: 'Custom PC Build', desc: 'Purpose-built gaming, editing, CAD, or workstation rigs with wholesale parts sourcing and clean cable management.', price: 'From ₦200,000 (labor)', time: '3–5 Days', war: '1-year labor warranty', guar: '24-hour stress test' },
  { id: 'os', label: '05 · Software & OS Setup', short: 'Same Day', title: 'Software & OS Setup', desc: 'Clean Windows or macOS install, drivers, updates, essential apps, antivirus & safe data migration.', price: 'From ₦60,000', time: 'Same Day', war: 'Post-setup WA help', guar: 'Ready out of the box' },
  { id: 'it', label: '06 · IT Consultation & Support', short: 'Ongoing', title: 'IT Consultation & Support', desc: 'On-demand and retainer IT support for SMEs — hardware advice, cybersecurity audits, backup strategy & staff training.', price: '₦80,000 / hour', time: 'Ongoing', war: 'Priority retainer SLAs', guar: 'Direct technician access' },
]

const FAQS = [
  { q: 'How does “No fix — no pay” work?', a: 'For qualifying repairs and data recovery, if we cannot fix the fault or recover your data, you pay ₦0 for the service. Diagnostics and exact options are explained before work starts.' },
  { q: 'What warranties do you provide?', a: 'Computer repairs carry a 90-day warranty, custom PC builds include a 1-year labor warranty, and new hardware carries manufacturer warranty.' },
  { q: 'Can I buy online and pay on delivery or transfer?', a: 'Yes — right now orders check out directly through WhatsApp with bank transfer or POS on pickup/delivery. Online card checkout is slated to slot straight into the cart.' },
  { q: 'Do you handle full office setups (power + Wi-Fi + CCTV + laptops)?', a: 'Yes — use the Setup Quote Builder above to bundle everything into one brief and we’ll schedule a site survey anywhere in Lagos.' },
]

function getLagosStatus() {
  const lagos = new Date(Date.now() + 3600000)
  const h = lagos.getUTCHours()
  const d = lagos.getUTCDay()
  const open = d >= 1 && d <= 6 && h >= 9 && h < 19
  return open
    ? { open: true, text: 'OPEN NOW · LAGOS · UNTIL 7 PM' }
    : { open: false, text: 'CLOSED NOW · OPENS MON–SAT 9 AM' }
}

export default function Home() {
  const { showToast } = useCart()
  const status = useMemo(() => getLagosStatus(), [])

  // Builder state
  const [presetKey, setPresetKey] = useState('office')
  const [selectedMods, setSelectedMods] = useState<string[]>(PRESETS.office.mods)

  // Triage state
  const [symId, setSymId] = useState('repair')

  // Repair tracker demo state
  const [ticketInput, setTicketInput] = useState('VJ-1042')
  const [activeTicket, setActiveTicket] = useState('VJ-1042')

  // Service directory state
  const [dirId, setDirId] = useState('repair')

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number>(0)

  // Restock alert state
  const [alertContact, setAlertContact] = useState('')

  const chosenMods = MODULES.filter(m => selectedMods.includes(m.id))
  const builderTotal = chosenMods.reduce((s, m) => s + m.price, 0)
  const builderDays = Math.max(0, ...chosenMods.map(m => m.days))
  const builderWaUrl = buildWhatsAppUrl(
    `Hi Vijosh Tech! I built a ${PRESETS[presetKey].label} quote:\n${chosenMods
      .map(m => `• ${m.name} (${naira(m.price)})`)
      .join('\n')}\n\nEst. Starting Budget: ${naira(builderTotal)}\nCan we finalize specs and book a survey?`
  )

  const toggleMod = (id: string) => {
    setSelectedMods(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]))
  }

  const activeSym = TRIAGE.find(t => t.id === symId) || TRIAGE[0]
  const activeDir = DIRECTORIES.find(d => d.id === dirId) || DIRECTORIES[0]
  const ticket = DEMO_TICKETS[activeTicket.trim().toUpperCase()]

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault()
    setActiveTicket(ticketInput.trim().toUpperCase())
  }

  const handleAlertSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!alertContact.trim()) return
    showToast('Subscribed for restock & deal alerts!')
    setAlertContact('')
  }

  return (
    <div>
      {/* ── HERO ── */}
      <section className="vj-band-a vj-hero" id="top">
        <div className="vj-wrap">
          <div className="vj-hero-top">
            <div>
              <div className="vj-led-tag">
                <i className={`vj-led-dot ${status.open ? '' : 'amber'}`} />
                <span>{status.text}</span>
              </div>
              <h1>
                All things tech.<br />
                Built to stay <em>online.</em>
              </h1>
            </div>
            <div className="vj-hero-right">
              <p>
                Laptops, power backup, CCTV, networking, repairs, data recovery, custom PCs, and software — engineered, sold, and supported by one Lagos team.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a className="btn btn-mint btn-sm" href="#builder">Build Instant Quote →</a>
                <a className="btn btn-ghost-d btn-sm" href="#ops">Track a Repair</a>
              </div>
            </div>
          </div>

          <div className="vj-lanes">
            <a className="vj-lane amber" href="#ops">
              <div>
                <span className="vj-lane-k">01 · Repairs &amp; Recovery</span>
                <h2>Something<br />broke.</h2>
                <p>Instant estimate, live repair status tracker, free diagnostics &amp; 90-day warranty.</p>
              </div>
              <div className="vj-lane-foot"><span>Triage or track job</span><span>↓</span></div>
            </a>
            <a className="vj-lane mint" href="#store">
              <div>
                <span className="vj-lane-k">02 · Online Hardware Store</span>
                <h2>I need<br />hardware.</h2>
                <p>Laptops, routers, UPS/inverters, CCTV &amp; PCs — quick-view specs + cart checkout.</p>
              </div>
              <div className="vj-lane-foot"><span>Shop store</span><span>↓</span></div>
            </a>
            <a className="vj-lane blue" href="#builder">
              <div>
                <span className="vj-lane-k">03 · Homes &amp; Offices</span>
                <h2>Build my<br />tech stack.</h2>
                <p>Bundle Wi-Fi, CCTV, power backup, laptops &amp; managed IT into one live estimate.</p>
              </div>
              <div className="vj-lane-foot"><span>Launch quote builder</span><span>↓</span></div>
            </a>
          </div>

          <div className="vj-trust-strip">
            <span><strong>500+</strong> Devices sold</span>
            <span><strong>1,200+</strong> Repairs done</span>
            <span><strong>97%</strong> Satisfaction</span>
            <span><strong>50+</strong> Business clients</span>
            <span><strong>8 Yrs</strong> In Lagos</span>
          </div>
        </div>
      </section>

      {/* ── STOREFRONT ── */}
      <StoreSection id="store" />

      {/* ── INTERACTIVE SETUP QUOTE BUILDER ── */}
      <section className="vj-band-a vj-sec" id="builder">
        <div className="vj-wrap">
          <div className="vj-sec-head">
            <div>
              <span className="vj-sec-k">// INTERACTIVE_CONFIGURATOR</span>
              <h2>Build your setup. See the cost live.</h2>
            </div>
            <p>Setting up a home office, studio, shop, or company floor? Pick a preset and toggle the tech you need for an instant brief.</p>
          </div>

          <div className="vj-builder">
            <div className="vj-b-left">
              <span className="vj-b-lbl">01 / Start with a preset (or customize below)</span>
              <div className="vj-presets">
                {Object.entries(PRESETS).map(([key, p]) => (
                  <button
                    key={key}
                    type="button"
                    className={`vj-preset ${presetKey === key ? 'active' : ''}`}
                    onClick={() => {
                      setPresetKey(key)
                      setSelectedMods(p.mods)
                    }}
                  >
                    <b>{p.label}</b>
                    <small>{p.sub}</small>
                  </button>
                ))}
              </div>

              <span className="vj-b-lbl">02 / Toggle modules you need</span>
              <div className="vj-modules">
                {MODULES.map(m => {
                  const selected = selectedMods.includes(m.id)
                  return (
                    <button
                      key={m.id}
                      type="button"
                      className={`vj-mod ${selected ? 'selected' : ''}`}
                      onClick={() => toggleMod(m.id)}
                    >
                      <div>
                        <strong>{m.name}</strong>
                        <small>{naira(m.price)}</small>
                      </div>
                      <span className="vj-chk">{selected ? '✓' : ''}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="vj-b-right">
              <div>
                <span className="vj-b-lbl">03 / Your Live Estimate Brief</span>
                <div className="vj-b-list">
                  {chosenMods.length === 0 ? (
                    <div style={{ color: '#71717A', fontSize: 13 }}>Select at least one module on the left.</div>
                  ) : (
                    chosenMods.map(m => (
                      <div key={m.id} className="vj-b-line">
                        <span>{m.name}</span>
                        <strong>{naira(m.price)}</strong>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div>
                <small className="vj-mono" style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#80808A' }}>
                  Estimated Starting Budget
                </small>
                <strong className="vj-mono" style={{ fontSize: 28, color: '#fff', display: 'block' }}>
                  {naira(builderTotal)}
                </strong>
                <div className="vj-mono" style={{ fontSize: 11, color: '#9CA3AF', marginTop: 4 }}>
                  {chosenMods.length === 0
                    ? 'Est. timeline: —'
                    : builderDays === 0
                    ? 'Ongoing support plan'
                    : `Est. turnaround: ~${builderDays} day${builderDays > 1 ? 's' : ''}`}
                </div>
                <a
                  className="btn btn-mint"
                  href={builderWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: '100%', marginTop: 16 }}
                >
                  Send This Setup Brief on WA →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CAPABILITY MATRIX + BRANDS ── */}
      <section className="vj-band-b vj-sec" id="capabilities">
        <div className="vj-wrap">
          <div className="vj-sec-head">
            <div>
              <span className="vj-sec-k">// FULL_STACK_CAPABILITY_MATRIX</span>
              <h2>Every corner of tech — one number.</h2>
            </div>
            <p>No bouncing between five vendors for laptops, cabling, power, cameras, and software.</p>
          </div>

          <div className="vj-matrix">
            {CAPABILITIES.map(c => (
              <div key={c.num} className="vj-m-cell">
                <span className="vj-m-num">{c.num}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="vj-brands-strip">
            <span className="vj-mono" style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#787885' }}>
              Brands we supply &amp; support
            </span>
            <div className="vj-brands-list">
              {['HP', 'DELL', 'LENOVO', 'TP-LINK', 'UBIQUITI', 'HIKVISION', 'APC', 'MICROSOFT'].map(b => (
                <span key={b}>{b}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRIAGE + REPAIR TRACKER ── */}
      <section className="vj-band-a vj-sec" id="ops">
        <div className="vj-wrap">
          <div className="vj-sec-head">
            <div>
              <span className="vj-sec-k">// REPAIR_DESK · ESTIMATE + LIVE_TRACKER</span>
              <h2>Diagnose fast. Track every step.</h2>
            </div>
            <p>Get a ballpark repair estimate on the left — or preview how customers will track live repair tickets on the right.</p>
          </div>

          <div className="vj-ops-grid">
            <div className="vj-panel">
              <div className="vj-panel-bar">
                <span>QUICK_DIAGNOSTIC_TRIAGE</span>
                <span>NO FIX = NO PAY</span>
              </div>
              <div className="vj-panel-pad">
                <div>
                  <div className="vj-sym-grid">
                    {TRIAGE.map(t => (
                      <button
                        key={t.id}
                        type="button"
                        className={`vj-sym ${symId === t.id ? 'active' : ''}`}
                        onClick={() => setSymId(t.id)}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <div className="vj-t-metrics">
                    <div>
                      <small>Starting Estimate</small>
                      <strong>{activeSym.price}</strong>
                    </div>
                    <div>
                      <small>Turnaround</small>
                      <strong style={{ color: '#fff' }}>{activeSym.time}</strong>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: '#A1A1AA', lineHeight: 1.55, marginTop: 12 }}>
                    {activeSym.note}
                  </p>
                </div>
                <a
                  className="btn btn-mint"
                  href={buildWhatsAppUrl(activeSym.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send Ticket on WhatsApp →
                </a>
              </div>
            </div>

            <div className="vj-panel">
              <div className="vj-panel-bar">
                <span>REPAIR_STATUS_TRACKER</span>
                <span>DEMO</span>
              </div>
              <div className="vj-panel-pad">
                <div>
                  <form className="vj-track-form" onSubmit={handleTrackSubmit}>
                    <input
                      type="text"
                      value={ticketInput}
                      onChange={e => setTicketInput(e.target.value)}
                      placeholder="Enter ticket e.g. VJ-1042"
                      aria-label="Repair ticket ID"
                    />
                    <button type="submit" className="btn btn-blue btn-sm">Track</button>
                  </form>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 10, color: '#71717A', marginBottom: 16 }}>
                    <span>Try demo:</span>
                    {Object.keys(DEMO_TICKETS).map(id => (
                      <button
                        key={id}
                        type="button"
                        className="vj-demo-id"
                        onClick={() => {
                          setTicketInput(id)
                          setActiveTicket(id)
                        }}
                      >
                        {id}
                      </button>
                    ))}
                  </div>

                  <div className="vj-track-card">
                    {!ticket ? (
                      <div style={{ fontSize: 13, color: '#A1A1AA' }}>
                        No demo ticket found for <strong style={{ color: '#fff' }}>{activeTicket || '—'}</strong>. Try VJ-1042, VJ-2088, or VJ-3110.
                      </div>
                    ) : (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 14 }}>
                          <div>
                            <div className="vj-mono" style={{ fontSize: 10, color: '#71717A' }}>{activeTicket}</div>
                            <strong style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: '#fff' }}>{ticket.device}</strong>
                          </div>
                          <span className="vj-mono" style={{ fontSize: 10, padding: '3px 7px', borderRadius: 3, background: 'rgba(32,227,178,0.14)', color: 'var(--mint)', textTransform: 'uppercase', fontWeight: 700, whiteSpace: 'nowrap' }}>
                            {ticket.status}
                          </span>
                        </div>
                        <div className="vj-steps-bar">
                          {['Received', 'Diagnosed', 'Repairing', 'Ready'].map((l, i) => (
                            <div key={l} className={`vj-st-seg ${i < ticket.stage ? 'done' : ''}`} />
                          ))}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', fontFamily: 'var(--font-mono)', fontSize: 9, color: '#71717A', textTransform: 'uppercase' }}>
                          {['Received', 'Diagnosed', 'Repairing', 'Ready'].map((l, i) => (
                            <span key={l} style={i < ticket.stage ? { color: '#E4E4E7' } : undefined}>{l}</span>
                          ))}
                        </div>
                        <p style={{ fontSize: 12.5, color: '#A1A1AA', marginTop: 12, marginBottom: 0 }}>{ticket.note}</p>
                        <div className="vj-mono" style={{ fontSize: 10.5, color: 'var(--mint)', marginTop: 8 }}>{ticket.eta}</div>
                      </>
                    )}
                  </div>
                </div>
                <p className="vj-mono" style={{ fontSize: 10, color: '#71717A', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
                  Ready to connect straight to a Supabase repairs table so customers check status without calling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FIELD LOG ── */}
      <section className="vj-band-b vj-sec" id="work">
        <div className="vj-wrap">
          <div className="vj-sec-head">
            <div>
              <span className="vj-sec-k">// FIELD_LOG · CASE_STUDIES</span>
              <h2>Recent builds &amp; saves.</h2>
            </div>
            <p>Installations, recoveries, and setups delivered for homes and businesses across Lagos.</p>
          </div>
          <div className="vj-log-grid">
            {[
              { bg: '#16161C', loc: 'Ikeja · Office Network', cap: '18-desk Cat6 + mesh Wi-Fi rollout', desc: 'Eliminated daily Wi-Fi drops across two floors with clean rack cabling, managed switch VLANs, and UPS power backup.', tags: ['Networking', 'UPS Backup', '1 Day'] },
              { bg: '#102348', loc: 'Yaba · Creative Studio', cap: '300GB failed drive recovery', desc: 'Recovered client video archives from an unreadable SSD, verified every project folder, and deployed automated backup drives.', tags: ['Data Recovery', 'Backup', '48 Hours'] },
              { bg: '#0A2920', loc: 'Surulere · Retail & Web', cap: 'CCTV kit + booking website launch', desc: 'Supplied & installed 4-channel night-vision security cameras alongside a fast mobile-first site wired to WhatsApp enquiries.', tags: ['CCTV', 'Website', 'Handover'] },
            ].map(item => (
              <article key={item.cap} className="vj-log-card">
                <div className="vj-log-top" style={{ background: item.bg }}>
                  <span className="vj-mono" style={{ fontSize: 10, color: 'var(--mint)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{item.loc}</span>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#fff' }}>{item.cap}</div>
                </div>
                <div className="vj-log-body">
                  <p style={{ fontSize: 13, color: '#A1A1AA', lineHeight: 1.55, margin: 0 }}>{item.desc}</p>
                  <div className="vj-log-tags">
                    {item.tags.map(t => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPLIT SERVICE DIRECTORY ── */}
      <section className="vj-band-a vj-sec" id="services">
        <div className="vj-wrap">
          <div className="vj-sec-head">
            <div>
              <span className="vj-sec-k">// SERVICE_DIRECTORY</span>
              <h2>Every discipline, clear pricing.</h2>
            </div>
            <p>Select a service to view starting price, turnaround, warranty, and guarantee upfront.</p>
          </div>

          <div className="vj-split-dir">
            <div className="vj-dir-list">
              {DIRECTORIES.map(d => (
                <button
                  key={d.id}
                  type="button"
                  className={`vj-dir-btn ${dirId === d.id ? 'active' : ''}`}
                  onClick={() => setDirId(d.id)}
                >
                  <span>{d.label}</span>
                  <small>{d.short}</small>
                </button>
              ))}
            </div>
            <div className="vj-dir-panel">
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 27, letterSpacing: '-0.03em', margin: '0 0 8px', color: '#fff' }}>
                  {activeDir.title}
                </h3>
                <p style={{ color: '#A1A1AA', fontSize: 14.5, lineHeight: 1.65, margin: 0 }}>
                  {activeDir.desc}
                </p>
                <div className="vj-spec-tbl">
                  <div className="vj-spec-r"><span>STARTING PRICE</span><strong>{activeDir.price}</strong></div>
                  <div className="vj-spec-r"><span>TURNAROUND</span><strong>{activeDir.time}</strong></div>
                  <div className="vj-spec-r"><span>WARRANTY</span><strong>{activeDir.war}</strong></div>
                  <div className="vj-spec-r"><span>GUARANTEE</span><strong>{activeDir.guar}</strong></div>
                </div>
              </div>
              <a
                className="btn btn-mint"
                href={serviceInquiryUrl(activeDir.title)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ alignSelf: 'flex-start' }}
              >
                Book via WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="vj-band-b vj-sec" id="reviews">
        <div className="vj-wrap">
          <div className="vj-sec-head">
            <div>
              <span className="vj-sec-k">// CLIENT_PROOF</span>
              <h2>Trusted across Lagos.</h2>
            </div>
            <p>Real answers on WhatsApp, transparent quotes upfront, and work backed by warranty.</p>
          </div>
          <div className="vj-mag">
            <div className="vj-q-hero">
              <span className="vj-mono" style={{ fontSize: 11, fontWeight: 700, color: 'var(--mint)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Featured Review · Ikeja
              </span>
              <blockquote>
                “Fixed our office network in one afternoon — no more drops. The team explained everything plainly.”
              </blockquote>
              <cite style={{ fontStyle: 'normal', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: '#A1A1AA', textTransform: 'uppercase' }}>
                Facilities Lead · Ikeja Office
              </cite>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="vj-q-mini">
                <p style={{ fontSize: 14.5, lineHeight: 1.55, margin: '0 0 14px', color: '#E4E4E7' }}>
                  “They recovered 300GB we thought was gone. Professional and honest about cost upfront.”
                </p>
                <span className="vj-mono" style={{ fontSize: 11, color: '#787885', textTransform: 'uppercase' }}>
                  Studio Owner · Yaba
                </span>
              </div>
              <div className="vj-q-mini">
                <p style={{ fontSize: 14.5, lineHeight: 1.55, margin: '0 0 14px', color: '#E4E4E7' }}>
                  “Our new site actually brings enquiries. Support is on WhatsApp, not a ticket queue.”
                </p>
                <span className="vj-mono" style={{ fontSize: 11, color: '#787885', textTransform: 'uppercase' }}>
                  Founder · Surulere
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ + RESTOCK ALERTS ── */}
      <section className="vj-band-a vj-sec" id="faq">
        <div className="vj-wrap">
          <div className="vj-sec-head">
            <div>
              <span className="vj-sec-k">// FAQ · CLEAR_ANSWERS</span>
              <h2>Common questions.</h2>
            </div>
            <p>No surprises before you drop off a device or place an order.</p>
          </div>
          <div className="vj-faq-wrap">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i
              return (
                <div key={item.q} className={`vj-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="vj-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  >
                    {item.q}
                    <span>+</span>
                  </button>
                  {isOpen && <div className="vj-faq-a">{item.a}</div>}
                </div>
              )
            })}
          </div>

          <div className="vj-alert-bar">
            <div>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 17, display: 'block', color: '#fff' }}>
                Get restock &amp; deal alerts.
              </strong>
              <small style={{ fontSize: 13, color: '#A1A1AA' }}>
                Fresh UK-used laptops, routers &amp; CCTV promos before they sell out.
              </small>
            </div>
            <form className="vj-alert-form" onSubmit={handleAlertSubmit}>
              <input
                type="text"
                value={alertContact}
                onChange={e => setAlertContact(e.target.value)}
                placeholder="WhatsApp number or email…"
                aria-label="WhatsApp number or email"
                required
              />
              <button type="submit" className="btn btn-mint btn-sm">Notify Me</button>
            </form>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA + HOURS ── */}
      <section className="vj-band-b vj-sec" id="contact">
        <div className="vj-wrap vj-close-grid">
          <div className="vj-cta-panel">
            <span className="vj-mono" style={{ fontSize: 10.5, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.85, marginBottom: 10 }}>
              // NO_FIX_NO_PAY
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.6vw, 2.9rem)', lineHeight: 1.02, letterSpacing: '-0.035em', margin: '0 0 12px', color: '#fff' }}>
              Ready to stay online?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 15, maxWidth: 440, margin: '0 0 24px' }}>
              Message a real technician on WhatsApp for repairs, hardware orders, or full office rollouts.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a className="btn btn-white" href={generalInquiryUrl()} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp →
              </a>
              <a className="btn btn-blue-out" href="tel:+2347031647276">
                Call +234 703 164 7276
              </a>
            </div>
          </div>

          <div className="vj-hours-tbl">
            <div className="vj-h-row"><span>Hours</span><strong>Mon – Sat · 9:00 AM – 7:00 PM</strong></div>
            <div className="vj-h-row"><span>Sunday</span><strong>Closed</strong></div>
            <div className="vj-h-row"><span>Location</span><strong>Lagos, Nigeria</strong></div>
            <div className="vj-h-row">
              <span>Email</span>
              <strong><a href="mailto:Vijoshconsults@gmail.com" style={{ textDecoration: 'none', color: 'var(--mint)' }}>Vijoshconsults@gmail.com</a></strong>
            </div>
            <div className="vj-h-row">
              <span>Social</span>
              <strong><a href="https://instagram.com/vijosh_tech_consults" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'var(--mint)' }}>@vijosh_tech_consults</a></strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
