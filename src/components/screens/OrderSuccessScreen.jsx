import { useEffect, useRef } from 'react'
import GiftCardVisual from '../shared/GiftCardVisual'
import { giftCards } from '../../mock/data/giftcards'
import { useMockApi } from '../../hooks/useMockApi'

/* ── Confetti ──────────────────────────────────────────── */
function Confetti() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    canvas.width  = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    const W = canvas.width, H = canvas.height

    const colors = ['#0A51E8','#2563EB','#4EAE8A','#F59E0B','#F472B6','#A78BFA','#34D399','#FB923C','#fff']
    const pieces = Array.from({ length: 120 }, () => ({
      x:     Math.random() * W,
      y:     -10 - Math.random() * 200,
      w:     5 + Math.random() * 8,
      h:     3 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy:    1.5 + Math.random() * 3.5,
      vx:    (Math.random() - 0.5) * 2,
      angle: Math.random() * Math.PI * 2,
      spin:  (Math.random() - 0.5) * 0.14,
      alpha: 1,
    }))

    let frame, elapsed = 0
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      elapsed += 16
      pieces.forEach(p => {
        p.y += p.vy
        p.x += p.vx
        p.angle += p.spin
        if (elapsed > 2200) p.alpha = Math.max(0, p.alpha - 0.012)
        if (p.y > H + 20) return
        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.translate(p.x + p.w / 2, p.y + p.h / 2)
        ctx.rotate(p.angle)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      })
      frame = requestAnimationFrame(draw)
    }
    draw()
    const t = setTimeout(() => cancelAnimationFrame(frame), 4200)
    return () => { cancelAnimationFrame(frame); clearTimeout(t) }
  }, [])

  return (
    <canvas ref={ref} style={{
      position: 'absolute', inset: 0,
      width: '100%', height: '100%',
      pointerEvents: 'none', zIndex: 20,
    }} />
  )
}

/* ── Screen ────────────────────────────────────────────── */
export default function OrderSuccessScreen({ onNavigate, screenData }) {
  const { call } = useMockApi()
  const { order, mode, totalPts } = screenData
  useEffect(() => {
    call('getOrderDetails', { orderId: order.orderId })
  }, [])

  const product = giftCards.find(g => g.productId === order.productId) || {
    brand: order.brand || order.productName, bannerColor: '#0A51E8',
    bannerTextColor: '#fff', logoUrl: order.logoUrl,
    country: 'Global', currency: order.currency,
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#f2f2f7', position:'relative' }}>
      <Confetti />

      {/* Success banner */}
      <div style={{
        flexShrink:0,
        background:'linear-gradient(135deg,#0A51E8,#2563EB)',
        paddingTop:52, paddingBottom:20, paddingLeft:16, paddingRight:16,
        textAlign:'center',
      }}>
        <div className="pop-in" style={{
          width:60, height:60, borderRadius:'50%',
          background:'rgba(255,255,255,.2)', backdropFilter:'blur(10px)',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:28, margin:'0 auto 10px',
        }}>🎉</div>
        <h1 style={{ color:'#fff', fontSize:20, fontWeight:800 }}>
          {mode==='loyalty' ? 'Points Redeemed!' : 'Order Confirmed!'}
        </h1>
        <p style={{ color:'rgba(255,255,255,.75)', fontSize:12, marginTop:4 }}>
          {mode==='loyalty' ? `${totalPts?.toLocaleString()} pts used` : `$${order.totalAmount} charged`}
          {' · '}Sent to {order.email}
        </p>
      </div>

      {/* Content */}
      <div className="no-scrollbar" style={{ flex:1, overflowY:'auto', minHeight:0, padding:'14px 14px 0' }}>
        <GiftCardVisual product={product} denomination={order.denomination} style={{ marginBottom:12 }} />

        {/* Order meta */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:12 }}>
          {[
            { label:'Order ID', value:order.orderId, mono:true },
            { label:'Amount', value: mode==='loyalty' ? `${totalPts?.toLocaleString()} pts` : `$${order.totalAmount}`, bold:true },
          ].map(item => (
            <div key={item.label} style={{ background:'#fff', borderRadius:14, padding:'10px 12px' }}>
              <p style={{ fontSize:11, color:'#4C5A70' }}>{item.label}</p>
              <p style={{
                fontSize:12, fontWeight:item.bold?800:600,
                color:item.bold?'#0A51E8':'#06182D',
                fontFamily:item.mono?'monospace':'inherit',
                marginTop:3, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
              }}>{item.value}</p>
            </div>
          ))}
        </div>

        {/* Voucher links */}
        <div style={{ marginBottom:12 }}>
          <p style={{ fontSize:11, fontWeight:700, color:'#4C5A70', textTransform:'uppercase', letterSpacing:'.6px', marginBottom:8 }}>
            🔗 Voucher Link{order.vouchers?.length>1?'s':''}
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {order.vouchers?.map((v, i) => (
              <div key={i} style={{
                background:'#fff', borderRadius:16, padding:'12px 14px',
                border:'1px solid #DBEAFE',
              }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontSize:11, color:'#4C5A70' }}>Voucher {order.vouchers.length>1?i+1:''}</p>
                    <p style={{
                      fontSize:11, fontFamily:'monospace', color:'#0A51E8',
                      marginTop:2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
                    }}>{v.redemptionUrl}</p>
                  </div>
                  <button
                    onClick={() => onNavigate('voucher', { voucher:v, product, denomination:order.denomination })}
                    style={{
                      flexShrink:0, padding:'7px 14px', borderRadius:12, border:'none', cursor:'pointer',
                      background:'linear-gradient(135deg,#0A51E8,#2563EB)',
                      color:'#fff', fontSize:12, fontWeight:700,
                    }}>
                    Claim →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* CTA */}
      <div style={{ flexShrink:0, padding:'10px 14px 18px', background:'#f2f2f7' }}>
        <button onClick={() => onNavigate('catalog')} style={{
          width:'100%', padding:'14px', borderRadius:16, border:'none', cursor:'pointer',
          background:'linear-gradient(135deg,#0A51E8,#2563EB)',
          color:'#fff', fontSize:15, fontWeight:700,
          boxShadow:'0 4px 16px rgba(10,81,232,.35)',
        }}>Continue Shopping</button>
      </div>
    </div>
  )
}
