import { useState } from 'react'
import { supabase } from '../lib/supabase'

const ADMIN_PASSWORD = 'vijosh2024'

const emptyForm = {
  name: '',
  category: 'business' as 'gaming' | 'business' | 'workstation' | 'budget',
  price: '',
  short_description: '',
  description: '',
  badge: '',
  in_stock: true,
  specs: {
    CPU: '',
    RAM: '',
    Storage: '',
    Display: '',
    Battery: '',
    GPU: '',
    OS: '',
    Condition: 'UK Used',
  },
}

export default function Admin() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [pwError, setPwError] = useState(false)

  const [form, setForm] = useState(emptyForm)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  // ── Auth ──
  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', background: '#070b12', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
        <div style={{ background: '#0f1829', border: '1px solid #1a2d4a', borderRadius: '16px', padding: '2.5rem', width: '100%', maxWidth: '380px' }}>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '2rem', textTransform: 'uppercase', color: '#dde5f5', margin: '0 0 0.5rem' }}>Admin Panel</h2>
          <p style={{ color: '#5a7090', fontSize: '0.875rem', margin: '0 0 1.5rem' }}>Enter password to continue</p>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => { setPassword(e.target.value); setPwError(false) }}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                if (password === ADMIN_PASSWORD) setAuthed(true)
                else setPwError(true)
              }
            }}
            style={{
              width: '100%', padding: '0.85rem 1rem', background: '#070b12',
              border: `1.5px solid ${pwError ? '#ef4444' : '#1a2d4a'}`,
              borderRadius: '8px', color: '#dde5f5', fontSize: '1rem',
              fontFamily: 'inherit', outline: 'none', marginBottom: '0.5rem',
              boxSizing: 'border-box',
            }}
          />
          {pwError && <p style={{ color: '#ef4444', fontSize: '0.8rem', margin: '0 0 1rem' }}>Incorrect password</p>}
          <button
            onClick={() => {
              if (password === ADMIN_PASSWORD) setAuthed(true)
              else setPwError(true)
            }}
            style={{
              width: '100%', padding: '0.85rem', background: '#06c2d6',
              border: 'none', borderRadius: '8px', color: '#070b12',
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
              fontSize: '1rem', letterSpacing: '0.06em', textTransform: 'uppercase',
              cursor: 'pointer', marginTop: '0.5rem',
            }}
          >
            Login
          </button>
        </div>
      </div>
    )
  }

  // ── Helpers ──
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleSpecChange = (key: string, value: string) => {
    setForm(f => ({ ...f, specs: { ...f.specs, [key]: value } }))
  }

  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.short_description || !imageFile) {
      setError('Please fill in Name, Price, Short Description, and upload an Image.')
      return
    }
    setSaving(true)
    setError('')

    try {
      // 1. Upload image to Supabase Storage
      const ext = imageFile.name.split('.').pop()
      const fileName = `${Date.now()}-${form.name.replace(/\s+/g, '-').toLowerCase()}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, imageFile)

      if (uploadError) throw uploadError

      // 2. Get public URL
      const { data: urlData } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName)

      const imageUrl = urlData.publicUrl

      // 3. Clean up empty spec fields
      const cleanSpecs: Record<string, string> = {}
      Object.entries(form.specs).forEach(([k, v]) => {
        if (v.trim()) cleanSpecs[k] = v.trim()
      })

      // 4. Insert product into database
      const { error: insertError } = await supabase.from('products').insert({
        name: form.name.trim(),
        category: form.category,
        price: Number(form.price),
        short_description: form.short_description.trim(),
        description: form.description.trim() || form.short_description.trim(),
        image_url: imageUrl,
        badge: form.badge.trim() || null,
        in_stock: form.in_stock,
        specs: cleanSpecs,
      })

      if (insertError) throw insertError

      // 5. Reset form
      setForm(emptyForm)
      setImageFile(null)
      setImagePreview(null)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 4000)
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Try again.')
    } finally {
      setSaving(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '0.75rem 1rem',
    background: '#070b12', border: '1.5px solid #1a2d4a',
    borderRadius: '8px', color: '#dde5f5', fontSize: '0.9rem',
    fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.72rem',
    letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5a7090',
    display: 'block', marginBottom: '0.4rem',
  }

  const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: '1.25rem' }}>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#070b12', padding: '2.5rem 1.5rem' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
          <div>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: '2.5rem', textTransform: 'uppercase', color: '#dde5f5', margin: 0 }}>
              Add Product
            </h1>
            <p style={{ color: '#5a7090', fontSize: '0.875rem', margin: '0.25rem 0 0' }}>Fill in the details and upload a photo</p>
          </div>
          <button onClick={() => setAuthed(false)} style={{ background: 'transparent', border: '1px solid #1a2d4a', color: '#5a7090', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.8rem' }}>
            Logout
          </button>
        </div>

        {/* Success banner */}
        {success && (
          <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '10px', padding: '1rem 1.25rem', marginBottom: '1.5rem', color: '#22c55e', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.9rem' }}>
            ✅ Product added successfully! It's now live on your store.
          </div>
        )}

        {/* Error banner */}
        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '10px', padding: '1rem 1.25rem', marginBottom: '1.5rem', color: '#ef4444', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.875rem' }}>
            ⚠️ {error}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>

          {/* Left column */}
          <div style={{ background: '#0f1829', border: '1px solid #1a2d4a', borderRadius: '16px', padding: '1.75rem' }}>
            <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1rem', textTransform: 'uppercase', color: '#06c2d6', letterSpacing: '0.1em', margin: '0 0 1.5rem' }}>Product Info</h3>

            <Field label="Product Name *">
              <input style={inputStyle} placeholder="e.g. HP EliteBook 840 G6" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </Field>

            <Field label="Category *">
              <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as any }))}>
                <option value="business">Business</option>
                <option value="gaming">Gaming</option>
                <option value="workstation">Workstation</option>
                <option value="budget">Budget</option>
              </select>
            </Field>

            <Field label="Price (₦) *">
              <input style={inputStyle} type="number" placeholder="e.g. 185000" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
            </Field>

            <Field label="Badge (optional)">
              <input style={inputStyle} placeholder="e.g. Best Seller, New Arrival, Hot Deal" value={form.badge} onChange={e => setForm(f => ({ ...f, badge: e.target.value }))} />
            </Field>

            <Field label="Short Description *">
              <textarea style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }} placeholder="One sentence summary shown on product cards" value={form.short_description} onChange={e => setForm(f => ({ ...f, short_description: e.target.value }))} />
            </Field>

            <Field label="Full Description">
              <textarea style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }} placeholder="Detailed description shown on product detail page" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            </Field>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <input type="checkbox" id="instock" checked={form.in_stock} onChange={e => setForm(f => ({ ...f, in_stock: e.target.checked }))} style={{ width: 18, height: 18, accentColor: '#06c2d6', cursor: 'pointer' }} />
              <label htmlFor="instock" style={{ ...labelStyle, margin: 0, cursor: 'pointer' }}>In Stock</label>
            </div>
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Image upload */}
            <div style={{ background: '#0f1829', border: '1px solid #1a2d4a', borderRadius: '16px', padding: '1.75rem' }}>
              <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1rem', textTransform: 'uppercase', color: '#06c2d6', letterSpacing: '0.1em', margin: '0 0 1.25rem' }}>Product Photo *</h3>

              <label style={{
                display: 'block', border: '2px dashed #1a2d4a', borderRadius: '12px',
                padding: '1.5rem', textAlign: 'center', cursor: 'pointer',
                transition: 'border-color 0.2s', background: '#070b12',
              }}>
                <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: '220px', objectFit: 'cover', borderRadius: '8px' }} />
                ) : (
                  <div>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3a5070" strokeWidth="1.5" style={{ margin: '0 auto 0.75rem', display: 'block' }}>
                      <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                    <p style={{ color: '#3a5070', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', margin: 0 }}>Click to upload photo</p>
                    <p style={{ color: '#2a3a50', fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', margin: '0.25rem 0 0' }}>JPG, PNG — any size</p>
                  </div>
                )}
              </label>
              {imagePreview && (
                <button onClick={() => { setImageFile(null); setImagePreview(null) }}
                  style={{ marginTop: '0.75rem', background: 'transparent', border: '1px solid #1a2d4a', color: '#5a7090', padding: '0.4rem 0.9rem', borderRadius: '6px', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.78rem', width: '100%' }}>
                  Remove photo
                </button>
              )}
            </div>

            {/* Specs */}
            <div style={{ background: '#0f1829', border: '1px solid #1a2d4a', borderRadius: '16px', padding: '1.75rem' }}>
              <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1rem', textTransform: 'uppercase', color: '#06c2d6', letterSpacing: '0.1em', margin: '0 0 1.25rem' }}>Specifications</h3>
              <p style={{ color: '#3a5070', fontSize: '0.78rem', fontFamily: 'Inter, sans-serif', margin: '0 0 1.25rem' }}>Leave blank any fields that don't apply</p>

              {Object.keys(emptyForm.specs).map(key => (
                <Field key={key} label={key}>
                  <input
                    style={inputStyle}
                    placeholder={
                      key === 'CPU' ? 'e.g. Intel Core i5-8350U' :
                      key === 'RAM' ? 'e.g. 8GB DDR4' :
                      key === 'Storage' ? 'e.g. 256GB SSD' :
                      key === 'Display' ? 'e.g. 14" FHD IPS' :
                      key === 'Battery' ? 'e.g. Up to 8hrs' :
                      key === 'GPU' ? 'e.g. Intel UHD 620 (leave blank if none)' :
                      key === 'OS' ? 'e.g. Windows 11 Pro' :
                      key === 'Condition' ? 'e.g. UK Used / Grade A' : ''
                    }
                    value={form.specs[key as keyof typeof form.specs]}
                    onChange={e => handleSpecChange(key, e.target.value)}
                  />
                </Field>
              ))}
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={saving}
          style={{
            width: '100%', marginTop: '1.5rem', padding: '1.1rem',
            background: saving ? '#1a2d4a' : '#06c2d6',
            border: 'none', borderRadius: '10px',
            color: saving ? '#5a7090' : '#070b12',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
            fontSize: '1.2rem', letterSpacing: '0.08em', textTransform: 'uppercase',
            cursor: saving ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
          }}
        >
          {saving ? 'Uploading & Saving...' : '+ Add Product to Store'}
        </button>
      </div>
    </div>
  )
}
