import { useState } from 'react'

function lighten(hex, amt = 60) {
  try {
    const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16)
    return `rgb(${Math.min(255,r+amt)},${Math.min(255,g+amt)},${Math.min(255,b+amt)})`
  } catch { return '#ffffff' }
}
function darken(hex, amt = 40) {
  try {
    const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16)
    return `rgb(${Math.max(0,r-amt)},${Math.max(0,g-amt)},${Math.max(0,b-amt)})`
  } catch { return '#000000' }
}

/* ── Real photo card ─────────────────────────────────────── */
function PhotoCard({ imageUrl, product, denomination, style }) {
  const [imgFailed, setImgFailed] = useState(false)

  if (imgFailed) {
    return <CssCard product={product} denomination={denomination} style={style} />
  }

  return (
    <div style={{
      position: 'relative',
      aspectRatio: '3/2',
      borderRadius: 14,
      overflow: 'hidden',
      boxShadow: '0 8px 24px rgba(0,0,0,.18), 0 2px 8px rgba(0,0,0,.12)',
      ...style,
    }}>
      <img
        src={imageUrl}
        alt={product.brand}
        onError={() => setImgFailed(true)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
      {/* Denomination badge overlay */}
      {denomination && (
        <div style={{
          position: 'absolute', top: 10, right: 10,
          background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(6px)',
          borderRadius: 8, padding: '4px 10px',
          color: '#fff', fontSize: 15, fontWeight: 800,
        }}>
          ${denomination}
        </div>
      )}
    </div>
  )
}

/* ── Premium CSS card (fallback) ─────────────────────────── */
function CssCard({ product, denomination, style }) {
  const bg   = product.bannerColor || '#0A51E8'
  const text = product.bannerTextColor || '#FFFFFF'
  const logo = product.logoUrl

  return (
    <div style={{
      position: 'relative',
      aspectRatio: '3/2',
      borderRadius: 14,
      overflow: 'hidden',
      background: `linear-gradient(135deg, ${bg} 0%, ${darken(bg, 35)} 100%)`,
      boxShadow: `0 12px 32px ${bg}55, 0 2px 8px rgba(0,0,0,.25)`,
      ...style,
    }}>
      {/* Decorative circles */}
      <div style={{
        position: 'absolute', top: -30, right: -30,
        width: 130, height: 130, borderRadius: '50%',
        background: `rgba(255,255,255,.10)`,
      }} />
      <div style={{
        position: 'absolute', bottom: -40, left: -20,
        width: 150, height: 150, borderRadius: '50%',
        background: `rgba(255,255,255,.06)`,
      }} />
      <div style={{
        position: 'absolute', top: '30%', left: '55%',
        width: 80, height: 80, borderRadius: '50%',
        background: `rgba(255,255,255,.04)`,
      }} />

      {/* Dot pattern */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.05,
        backgroundImage: `radial-gradient(${text} 1px, transparent 1px)`,
        backgroundSize: '14px 14px',
      }} />

      {/* Shimmer sweep */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,.08) 50%, transparent 60%)',
        animation: 'shimmerSlide 3s linear infinite',
      }} />

      {/* Content */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '12px 14px',
      }}>
        {/* Top row: logo + denomination */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          {/* Logo pill */}
          <div style={{
            background: 'rgba(255,255,255,.18)',
            backdropFilter: 'blur(8px)',
            borderRadius: 8,
            padding: '4px 8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            minWidth: 44, height: 32,
          }}>
            <img
              src={logo}
              alt={product.brand}
              style={{ width: 28, height: 22, objectFit: 'contain' }}
              onError={e => {
                e.currentTarget.style.display = 'none'
                const sib = e.currentTarget.nextSibling
                if (sib) sib.style.display = 'block'
              }}
            />
            <span style={{
              display: 'none', color: text,
              fontSize: 14, fontWeight: 800, lineHeight: 1,
            }}>
              {product.brand?.charAt(0)}
            </span>
          </div>

          {/* Denomination */}
          {denomination && (
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: text, opacity: 0.55, fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>Value</div>
              <div style={{ color: text, fontSize: 22, fontWeight: 900, lineHeight: 1, marginTop: 2 }}>${denomination}</div>
            </div>
          )}
        </div>

        {/* Bottom row: brand name + stripe */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ color: text, opacity: 0.5, fontSize: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 3 }}>
              Gift Card
            </div>
            <div style={{ color: text, fontSize: 14, fontWeight: 800, letterSpacing: 0.3 }}>
              {product.brand}
            </div>
          </div>
          {/* Magnetic stripe decorative */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3, opacity: 0.3 }}>
            {[20, 14, 18].map((w, i) => (
              <div key={i} style={{ height: 2, width: w, borderRadius: 2, background: text }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Public export ───────────────────────────────────────── */
export default function GiftCardVisual({ product, denomination, style = {} }) {
  if (product.imageUrl) {
    return <PhotoCard imageUrl={product.imageUrl} product={product} denomination={denomination} style={style} />
  }
  return <CssCard product={product} denomination={denomination} style={style} />
}
