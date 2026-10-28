/**
 * VIJOSH TECH CONSULTS — Brand mark
 * Derived from the shipped identity: electric-blue V (#1657FF), teal J (#20E3B2 / #1CC29A),
 * amber terminals (#FDB94E), deep navy field (#0A1931 / #0F2342), tagline "We build to keep you online."
 */
export function VJMark({ size = 40, variant = 'color' }: { size?: number; variant?: 'color' | 'mono-dark' | 'mono-light' }) {
  const palettes = {
    color: { v: '#1657FF', j: '#20E3B2', dot: '#FDB94E' },
    'mono-dark': { v: '#0A1931', j: '#0A1931', dot: '#0A1931' }, // for light surfaces
    'mono-light': { v: '#EEF2FF', j: '#EEF2FF', dot: '#EEF2FF' }, // for navy surfaces
  } as const
  const c = palettes[variant]
  // On mono variants the J's teal shifts to match; color-accurate brand dot stays on color variant only
  const jFill = variant === 'color' ? '#1DBE9B' : c.j

  return (
    <svg width={size} height={size} viewBox="0 0 100 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* V — electric blue */}
      <path d="M6 8 L32 62 L58 8" stroke={c.v} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      {/* J — teal, hooks off the V's right arm */}
      <path d="M58 8 H90 V46 C90 58 82 66 70 66" stroke={jFill} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Amber terminals — top of V, tail of J */}
      {variant === 'color' && (
        <>
          <circle cx="6" cy="8" r="6.5" fill={c.dot} stroke="white" strokeOpacity="0.12" strokeWidth="1" />
          <circle cx="70" cy="66" r="6.5" fill={c.dot} stroke="white" strokeOpacity="0.12" strokeWidth="1" />
        </>
      )}
    </svg>
  )
}

export function Lockup({
  size = 28,
  theme = 'dark',
}: {
  size?: number
  theme?: 'dark' | 'light'
}) {
  // On dark/navy: VI=white, J=mint, TECH CONSULTS=pale. On light: VIJOSH=navy, J=teal-ink.
  const isDark = theme === 'dark'
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.45, lineHeight: 1 }}>
      <VJMark size={size} variant="color" />
      <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 2 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, letterSpacing: '-0.02em', fontSize: size * 0.95, lineHeight: 1, display: 'flex', gap: 0 }}>
          <span style={{ color: isDark ? '#ffffff' : '#0A1931' }}>VI</span>
          <span style={{ color: '#20E3B2' }}>J</span>
          <span style={{ color: isDark ? '#ffffff' : '#0A1931' }}>OSH</span>
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            letterSpacing: '0.22em',
            fontSize: size * 0.28,
            color: isDark ? '#9BB0D6' : '#4A5A78',
            textTransform: 'uppercase',
          }}
        >
          TECH CONSULTS
        </span>
      </span>
    </span>
  )
}
