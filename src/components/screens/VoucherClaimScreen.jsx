import { useState } from 'react'
import GiftCardVisual from '../shared/GiftCardVisual'

export default function VoucherClaimScreen({ onBack, screenData }) {
  const { voucher, product, denomination } = screenData
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(voucher.voucherCode)
    setCopied(true); setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#f2f2f7' }}>

      {/* Nav */}
      <div style={{ paddingTop:52, paddingBottom:4, paddingLeft:14, paddingRight:14, background:'#f2f2f7', flexShrink:0 }}>
        <button onClick={onBack} style={{
          display:'flex', alignItems:'center', gap:4, background:'rgba(116,116,128,.12)',
          border:'none', cursor:'pointer', padding:'5px 12px 5px 8px', borderRadius:20,
          fontSize:13, fontWeight:600, color:'#0A51E8',
        }}>‹ Back</button>
      </div>

      <div className="no-scrollbar" style={{ flex:1, overflowY:'auto', minHeight:0, padding:'10px 14px 18px' }}>

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:16 }}>
          <div style={{ fontSize:36, marginBottom:8 }}>🎁</div>
          <h1 style={{ fontSize:20, fontWeight:800, color:'#06182D' }}>Your Gift Card</h1>
          <p style={{ fontSize:12, color:'#4C5A70', marginTop:4 }}>
            {product.brand} · ${denomination}
          </p>
        </div>

        <GiftCardVisual product={product} denomination={denomination} style={{ marginBottom:14 }} />

        {/* Voucher code card */}
        <div style={{ background:'#fff', borderRadius:20, overflow:'hidden', marginBottom:12, border:'1px solid #e2e8f0', boxShadow:'0 4px 20px rgba(10,81,232,.08)' }}>
          <div style={{ background:'linear-gradient(135deg,#06182D,#0A2456)', padding:'20px 18px' }}>
            <p style={{ color:'rgba(255,255,255,.5)', fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:'.8px', marginBottom:10 }}>
              Voucher Code
            </p>
            <p style={{ color:'#fff', fontSize:16, fontWeight:800, fontFamily:'monospace', letterSpacing:3, wordBreak:'break-all', lineHeight:1.6 }}>
              {voucher.voucherCode}
            </p>
            {voucher.pin && (
              <div style={{ marginTop:12, paddingTop:12, borderTop:'1px solid rgba(255,255,255,.1)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <p style={{ color:'rgba(255,255,255,.5)', fontSize:11 }}>PIN</p>
                <p style={{ fontFamily:'monospace', fontWeight:700, color:'#fff', fontSize:15, letterSpacing:2 }}>{voucher.pin}</p>
              </div>
            )}
            {voucher.validity && voucher.validity !== 'No expiry' && (
              <p style={{ color:'rgba(255,255,255,.35)', fontSize:10, marginTop:10 }}>Valid until {voucher.validity}</p>
            )}
          </div>
        </div>

        {/* Copy button */}
        <button onClick={copy} style={{
          width:'100%', padding:'14px', borderRadius:16, border:'none', cursor:'pointer',
          background: copied ? 'linear-gradient(135deg,#4EAE8A,#3D9B7A)' : 'linear-gradient(135deg,#0A51E8,#2563EB)',
          color:'#fff', fontSize:15, fontWeight:700,
          boxShadow:'0 4px 16px rgba(10,81,232,.35)',
          marginBottom:10, transition:'background .2s',
        }}>
          {copied ? '✓ Copied to Clipboard!' : '📋 Copy Code'}
        </button>

        <div style={{ background:'#fff', borderRadius:14, padding:'10px 14px', textAlign:'center' }}>
          <p style={{ fontSize:12, color:'#4C5A70' }}>
            Redeem at <strong style={{ color:'#06182D' }}>{product.brand?.toLowerCase()}.com</strong>
          </p>
        </div>

      </div>
    </div>
  )
}
