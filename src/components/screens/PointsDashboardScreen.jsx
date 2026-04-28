import { useState } from 'react'
import { useMockApi } from '../../hooks/useMockApi'

const EARNED = [
  { icon: '🏆', label: 'Q4 Performance Bonus',   pts: 5000,  date: 'Dec 2024' },
  { icon: '✅', label: 'Project Completion',      pts: 3000,  date: 'Nov 2024' },
  { icon: '👥', label: 'Referral Reward',          pts: 2500,  date: 'Oct 2024' },
  { icon: '🎂', label: '5-Year Work Anniversary', pts: 2000,  date: 'Sep 2024' },
]

const TOTAL   = 12500
const TARGET  = 15000
const PCT     = Math.round((TOTAL / TARGET) * 100)

const AUTH_STEPS = [
  'Initiating OAuth 2.0 client credentials',
  'Requesting API access token',
  'Token validated — API ready',
]

export default function PointsDashboardScreen({ onNavigate }) {
  const { callAuth } = useMockApi()
  const [loading, setLoading] = useState(false)
  const [step, setStep]       = useState(0)
  const [done, setDone]       = useState(false)

  const handleRedeem = async () => {
    setLoading(true)
    setStep(0)
    const t1 = setTimeout(() => setStep(1), 700)
    const t2 = setTimeout(() => setStep(2), 1500)
    await callAuth('validateToken', {
      grant_type: 'client_credentials',
      client_id: 'xoxo_loyalty_e7c2a1',
      client_secret: '••••••••••••••••',
    })
    clearTimeout(t1); clearTimeout(t2)
    setDone(true)
    setTimeout(() => onNavigate('catalog'), 700)
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#f2f2f7' }}>

      {/* Header */}
      <div style={{
        flexShrink:0,
        background:'linear-gradient(135deg,#0A51E8,#0A3FBF)',
        paddingTop:52, paddingBottom:22, paddingLeft:18, paddingRight:18,
      }}>
        <p style={{ color:'rgba(255,255,255,.7)', fontSize:12, fontWeight:500, marginBottom:4 }}>
          Acme Corporation · Employee Rewards
        </p>
        <h1 style={{ color:'#fff', fontSize:22, fontWeight:800, letterSpacing:-.3 }}>
          👋 Good morning, Sarah!
        </h1>
        <p style={{ color:'rgba(255,255,255,.7)', fontSize:12, marginTop:3 }}>
          You have rewards waiting to be redeemed.
        </p>
      </div>

      {/* Scrollable */}
      <div className="no-scrollbar" style={{ flex:1, overflowY:'auto', minHeight:0, padding:'14px 14px 0' }}>

        {/* Points card */}
        <div style={{
          background:'#fff', borderRadius:20, padding:'18px 18px 16px',
          marginBottom:12, boxShadow:'0 2px 12px rgba(10,81,232,.12)',
          border:'1.5px solid rgba(10,81,232,.15)',
        }}>
          <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:14 }}>
            <div>
              <p style={{ fontSize:11, fontWeight:700, color:'#4C5A70', textTransform:'uppercase', letterSpacing:'.6px', marginBottom:6 }}>
                Available Points
              </p>
              <p style={{ fontSize:38, fontWeight:900, color:'#0A51E8', lineHeight:1, letterSpacing:-1 }}>
                {TOTAL.toLocaleString()}
              </p>
              <p style={{ fontSize:12, color:'#4C5A70', marginTop:4 }}>
                ≈ ${(TOTAL / 100).toFixed(0)} in gift card value
              </p>
            </div>
            <div style={{
              width:48, height:48, borderRadius:14, flexShrink:0,
              background:'rgba(10,81,232,.08)',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:22,
            }}>🎁</div>
          </div>

          {/* Progress bar */}
          <div>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
              <p style={{ fontSize:11, color:'#4C5A70' }}>Annual target progress</p>
              <p style={{ fontSize:11, fontWeight:700, color:'#0A51E8' }}>{PCT}%</p>
            </div>
            <div style={{ height:7, borderRadius:10, background:'#f2f2f7', overflow:'hidden' }}>
              <div style={{
                height:'100%', width:`${PCT}%`, borderRadius:10,
                background:'linear-gradient(90deg,#0A51E8,#2563EB)',
                transition:'width .6s ease',
              }} />
            </div>
            <p style={{ fontSize:10, color:'#4C5A70', marginTop:4 }}>
              {TOTAL.toLocaleString()} / {TARGET.toLocaleString()} pts · {(TARGET - TOTAL).toLocaleString()} pts to go
            </p>
          </div>
        </div>

        {/* How you earned */}
        <p style={{ fontSize:11, fontWeight:700, color:'#4C5A70', textTransform:'uppercase', letterSpacing:'.6px', marginBottom:8 }}>
          How You Earned
        </p>
        <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:14 }}>
          {EARNED.map((e, i) => (
            <div key={i} style={{
              background:'#fff', borderRadius:14, padding:'11px 14px',
              display:'flex', alignItems:'center', gap:12,
            }}>
              <div style={{
                width:38, height:38, borderRadius:12, flexShrink:0,
                background:'rgba(10,81,232,.06)',
                display:'flex', alignItems:'center', justifyContent:'center', fontSize:17,
              }}>{e.icon}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <p style={{ fontSize:13, fontWeight:600, color:'#06182D' }}>{e.label}</p>
                <p style={{ fontSize:11, color:'#4C5A70', marginTop:2 }}>{e.date}</p>
              </div>
              <p style={{ fontSize:13, fontWeight:800, color:'#0A51E8', flexShrink:0 }}>
                +{e.pts.toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* Info note */}
        <div style={{ background:'#EFF6FF', borderRadius:14, padding:'10px 14px', marginBottom:14, display:'flex', gap:8 }}>
          <span style={{ fontSize:15 }}>💡</span>
          <p style={{ fontSize:11, color:'#1e40af', lineHeight:1.6 }}>
            Points convert at <strong>100 pts = $1</strong>. Redeem for 500+ global gift card brands.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div style={{ flexShrink:0, padding:'10px 14px 18px', background:'#f2f2f7' }}>
        {!loading ? (
          <button
            onClick={handleRedeem}
            style={{
              width:'100%', padding:'15px', borderRadius:16, border:'none', cursor:'pointer',
              background:'linear-gradient(135deg,#0A51E8,#0A3FBF)',
              color:'#fff', fontSize:15, fontWeight:700,
              boxShadow:'0 4px 16px rgba(10,81,232,.35)',
              display:'flex', alignItems:'center', justifyContent:'center', gap:8,
            }}>
            Redeem Points →
          </button>
        ) : done ? (
          <div style={{
            width:'100%', padding:'15px', borderRadius:16,
            background:'#4EAE8A',
            color:'#fff', fontSize:15, fontWeight:700,
            display:'flex', alignItems:'center', justifyContent:'center', gap:8,
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8l4 4 6-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            API Ready — Loading Catalog…
          </div>
        ) : (
          <div style={{ background:'#fff', borderRadius:16, padding:'14px 16px', border:'1px solid #DBEAFE' }}>
            <p style={{ fontSize:10, fontWeight:700, color:'#0A51E8', textTransform:'uppercase', letterSpacing:'.8px', marginBottom:10 }}>
              OAuth 2.0 Authorization
            </p>
            {AUTH_STEPS.map((s, i) => {
              const past   = i < step
              const active = i === step
              return (
                <div key={i} style={{
                  display:'flex', alignItems:'center', gap:10,
                  padding:'7px 0',
                  borderBottom: i < 2 ? '1px solid #f0f4f8' : 'none',
                }}>
                  <div style={{
                    width:22, height:22, borderRadius:'50%', flexShrink:0,
                    background: past ? '#4EAE8A' : active ? '#0A51E8' : '#f0f4f8',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    transition:'background .3s',
                  }}>
                    {past ? (
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : active ? (
                      <svg className="spinner" style={{width:11,height:11}} viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.35)" strokeWidth="3"/>
                        <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
                      </svg>
                    ) : (
                      <span style={{ fontSize:9, fontWeight:700, color:'#c8d0dc' }}>{i+1}</span>
                    )}
                  </div>
                  <span style={{
                    fontSize:12,
                    fontWeight: active ? 600 : 400,
                    color: past ? '#4EAE8A' : active ? '#06182D' : '#b0bac8',
                    transition:'color .3s',
                  }}>
                    {s}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
