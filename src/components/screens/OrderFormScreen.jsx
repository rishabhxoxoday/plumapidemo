import { useState } from 'react'
import { useMockApi } from '../../hooks/useMockApi'
import GiftCardVisual from '../shared/GiftCardVisual'

export default function OrderFormScreen({ onNavigate, onBack, screenData, mode }) {
  const { product, denomination } = screenData
  const { call } = useMockApi()
  const [email, setEmail]     = useState('recipient@example.com')
  const [qty, setQty]         = useState(1)
  const [notify]              = useState(true)
  const [loading, setLoading] = useState(false)
  const [err, setErr]         = useState(null)

  const pts = denomination * (product.pointsPerDollar||100) * qty
  const total = denomination * qty

  const submit = async (e) => {
    e?.preventDefault()
    setLoading(true); setErr(null)
    try {
      // Check wallet balance first (Xoxoday prefunding model)
      await call('getBalance', {})

      // Place the order — voucher codes are returned directly in this response
      const res = await call('placeOrder', {
        productId: product.productId,
        denomination: String(denomination),
        quantity: String(qty),
        poNumber: `PO-${Date.now()}`,
        email,
        contact: '',
        tag: mode==='loyalty' ? 'loyalty_redemption' : 'b2c_store',
        notifyReceiverEmail: notify ? 1 : 0,
      })
      const placed = res.data.placeOrder
      onNavigate('success', {
        order: {
          ...placed,
          productId: product.productId,
          denomination,
          brand: product.brand,
          logoUrl: product.logoUrl,
        },
        mode,
        totalPts: pts,
      })
    } catch { setErr('Something went wrong. Please try again.') }
    finally { setLoading(false) }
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
        <h1 style={{ fontSize:20, fontWeight:800, color:'#06182D', marginTop:8 }}>
          {mode==='loyalty' ? 'Redeem Points' : 'Confirm Order'}
        </h1>
      </div>

      {/* Scrollable */}
      <div className="no-scrollbar" style={{ flex:1, overflowY:'auto', minHeight:0, padding:'10px 14px 0' }}>
        <GiftCardVisual product={product} denomination={denomination} style={{ marginBottom:12 }} />

        {/* Summary card */}
        <div style={{ background:'#fff', borderRadius:18, padding:'14px 16px', marginBottom:12 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <p style={{ fontSize:13, fontWeight:700, color:'#06182D' }}>{product.name}</p>
              <p style={{ fontSize:12, color:'#4C5A70', marginTop:2 }}>${denomination} × {qty}</p>
            </div>
            <p style={{ fontSize:18, fontWeight:800, color:'#0A51E8' }}>
              {mode==='loyalty' ? `${pts.toLocaleString()} pts` : `$${total}`}
            </p>
          </div>
        </div>

        {/* Form */}
        <div style={{ background:'#fff', borderRadius:18, padding:'14px 16px', marginBottom:12 }}>
          <label style={{ fontSize:11, fontWeight:700, color:'#4C5A70', textTransform:'uppercase', letterSpacing:'.6px', display:'block', marginBottom:7 }}>
            Recipient Email
          </label>
          <input
            type="email" value={email} onChange={e=>setEmail(e.target.value)} required
            style={{
              width:'100%', padding:'11px 13px', borderRadius:12,
              background:'#f2f2f7', border:'none', fontSize:13, color:'#06182D', outline:'none',
            }}
          />
        </div>

        {/* Quantity */}
        <div style={{ background:'#fff', borderRadius:18, padding:'14px 16px', marginBottom:12 }}>
          <p style={{ fontSize:11, fontWeight:700, color:'#4C5A70', textTransform:'uppercase', letterSpacing:'.6px', marginBottom:10 }}>Quantity</p>
          <div style={{ display:'flex', alignItems:'center', gap:16 }}>
            <button onClick={()=>setQty(q=>Math.max(1,q-1))}
              style={{ width:34,height:34,borderRadius:'50%',background:'#f2f2f7',border:'none',cursor:'pointer',fontSize:20,fontWeight:300,color:'#06182D' }}>−</button>
            <span style={{ fontSize:16,fontWeight:700,color:'#06182D',minWidth:20,textAlign:'center' }}>{qty}</span>
            <button onClick={()=>setQty(q=>Math.min(10,q+1))}
              style={{ width:34,height:34,borderRadius:'50%',background:'#0A51E8',border:'none',cursor:'pointer',fontSize:20,fontWeight:300,color:'#fff' }}>+</button>
          </div>
        </div>

        {err &&<p style={{ color:'#CC4141', fontSize:12, textAlign:'center', marginBottom:8 }}>{err}</p>}
        <div style={{ height:8 }} />
      </div>

      {/* CTA */}
      <div style={{ flexShrink:0, padding:'10px 14px 18px', background:'#f2f2f7' }}>
        <button
          onClick={submit} disabled={loading}
          style={{
            width:'100%', padding:'14px', borderRadius:16, border:'none',
            background: 'linear-gradient(135deg,#0A51E8,#2563EB)',
            color:'#fff', fontSize:15, fontWeight:700, cursor:'pointer',
            boxShadow:'0 4px 16px rgba(10,81,232,.35)',
            display:'flex', alignItems:'center', justifyContent:'center', gap:8,
            opacity: loading ? .7 : 1,
          }}>
          {loading && (
            <svg className="spinner" style={{width:16,height:16}} viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.3)" strokeWidth="3"/>
              <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          )}
          {loading ? 'Processing…' : mode==='loyalty' ? `Confirm · ${pts.toLocaleString()} pts` : `Pay $${total}`}
        </button>
      </div>
    </div>
  )
}
