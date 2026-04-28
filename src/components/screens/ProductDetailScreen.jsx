import { useState } from 'react'
import GiftCardVisual from '../shared/GiftCardVisual'

export default function ProductDetailScreen({ onNavigate, onBack, screenData, mode, points }) {
  const { product } = screenData
  const [sel, setSel] = useState(product.exchangeRates[0]?.denomination)
  const pts = sel * (product.pointsPerDollar || 100)
  const canAfford = mode !== 'loyalty' || !points || points >= pts

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#f2f2f7' }}>
      {/* Nav */}
      <div style={{ paddingTop: 52, paddingBottom: 4, paddingLeft: 14, paddingRight: 14, background: '#f2f2f7', flexShrink: 0 }}>
        <button onClick={onBack} style={{
          display:'flex', alignItems:'center', gap:4,
          background:'rgba(116,116,128,.12)', border:'none', cursor:'pointer',
          padding:'5px 12px 5px 8px', borderRadius:20,
          fontSize:13, fontWeight:600, color:'#0A51E8',
        }}>
          ‹ Back
        </button>
      </div>

      {/* Scrollable content */}
      <div className="no-scrollbar" style={{ flex:1, overflowY:'auto', minHeight:0, padding:'10px 14px 0' }}>
        {/* Card visual */}
        <GiftCardVisual product={product} denomination={sel} style={{ marginBottom:16 }} />

        {/* Info */}
        <div style={{ background:'#fff', borderRadius:18, padding:'14px 16px', marginBottom:12 }}>
          <h1 style={{ fontSize:18, fontWeight:800, color:'#06182D', marginBottom:3 }}>{product.name}</h1>
          <p style={{ fontSize:12, color:'#4C5A70' }}>{product.categories?.[0]} · {product.country}</p>
        </div>

        {/* Denomination picker */}
        <div style={{ background:'#fff', borderRadius:18, padding:'14px 16px', marginBottom:12 }}>
          <p style={{ fontSize:11, fontWeight:700, color:'#4C5A70', textTransform:'uppercase', letterSpacing:'.6px', marginBottom:10 }}>
            {mode==='loyalty' ? 'Redeem for' : 'Select Value'}
          </p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {product.exchangeRates.map(r => {
              const rPts = r.denomination * (product.pointsPerDollar||100)
              const ok = mode!=='loyalty' || !points || points>=rPts
              const active = sel===r.denomination
              return (
                <button key={r.denomination} onClick={()=>ok&&setSel(r.denomination)}
                  style={{
                    padding: mode==='loyalty' ? '8px 14px' : '8px 18px',
                    borderRadius:12, border:'none', cursor:ok?'pointer':'not-allowed',
                    background: active
                      ? 'linear-gradient(135deg,#0A51E8,#2563EB)'
                      : ok ? '#f2f2f7' : '#e5e5ea',
                    color: active ? '#fff' : ok ? '#06182D' : '#c7c7cc',
                    fontSize:13, fontWeight:700,
                    transition:'all .15s',
                    boxShadow: active ? '0 2px 10px rgba(10,81,232,.3)' : 'none',
                  }}>
                  <div>${r.denomination}</div>
                  {mode==='loyalty' && (
                    <div style={{ fontSize:10, opacity:.8, marginTop:1 }}>{rPts.toLocaleString()} pts</div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Terms */}
        <div style={{ background:'#fff', borderRadius:18, padding:'14px 16px', marginBottom:12 }}>
          <p style={{ fontSize:11, fontWeight:700, color:'#4C5A70', textTransform:'uppercase', letterSpacing:'.6px', marginBottom:8 }}>Terms</p>
          <p style={{ fontSize:12, color:'#4C5A70', lineHeight:1.6 }}>{product.terms}</p>
        </div>
        <div style={{ height:12 }} />
      </div>

      {/* CTA */}
      <div style={{ flexShrink:0, padding:'10px 14px 18px', background:'#f2f2f7' }}>
        {!canAfford && (
          <p style={{ textAlign:'center', fontSize:11, color:'#CC4141', marginBottom:6 }}>
            Need {(pts-(points||0)).toLocaleString()} more points
          </p>
        )}
        <button
          disabled={!canAfford}
          onClick={() => onNavigate('order', { product, denomination: sel })}
          style={{
            width:'100%', padding:'14px', borderRadius:16, border:'none', cursor:'pointer',
            background: !canAfford ? '#e5e5ea' : 'linear-gradient(135deg,#0A51E8,#2563EB)',
            color: !canAfford ? '#8e8e93' : '#fff',
            fontSize:15, fontWeight:700,
            boxShadow: canAfford ? '0 4px 16px rgba(10,81,232,.35)' : 'none',
          }}>
          {mode==='loyalty' ? `Redeem · ${pts.toLocaleString()} pts` : `Buy for $${sel}`}
        </button>
      </div>
    </div>
  )
}
