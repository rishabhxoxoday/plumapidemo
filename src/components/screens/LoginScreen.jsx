import { useState } from 'react'
import { useMockApi } from '../../hooks/useMockApi'

const AUTH_STEPS = [
  'Initiating OAuth 2.0 client credentials',
  'Requesting API access token',
  'Token validated — API ready',
]

/* ── Shared field component ────────────────────────────── */
function Field({ label, value }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#4C5A70', textTransform:'uppercase', letterSpacing:'.6px', marginBottom:6 }}>
        {label}
      </label>
      <div style={{ background:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:10, padding:'11px 14px', color:'#06182D', fontSize:13 }}>
        {value}
      </div>
    </div>
  )
}

/* ── OAuth steps ───────────────────────────────────────── */
function OAuthSteps({ step }) {
  return (
    <div style={{ padding:'2px 0 8px' }}>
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
  )
}

/* ── B2C Login ─────────────────────────────────────────── */
function B2CLogin({ onNavigate }) {
  const { callAuth } = useMockApi()
  // phases: idle → signing → signed → oauth → ready
  const [phase, setPhase] = useState('idle')
  const [step, setStep]   = useState(0)

  const handleLogin = async (e) => {
    e.preventDefault()
    // 1) Simple user sign-in (no API call)
    setPhase('signing')
    await new Promise(r => setTimeout(r, 900))
    setPhase('signed')
    await new Promise(r => setTimeout(r, 550))
    // 2) OAuth 2.0 to access Xoxoday APIs
    setPhase('oauth')
    setStep(0)
    const t1 = setTimeout(() => setStep(1), 700)
    const t2 = setTimeout(() => setStep(2), 1500)
    await callAuth('validateToken', {
      grant_type: 'client_credentials',
      client_id: 'xoxo_client_a3f9b2',
      client_secret: '••••••••••••••••',
    })
    clearTimeout(t1); clearTimeout(t2)
    setPhase('ready')
    setTimeout(() => onNavigate('catalog'), 750)
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC' }}>
      <div style={{ paddingTop: 52 }} />

      {/* Logo area */}
      <div style={{ padding:'28px 24px 0', display:'flex', flexDirection:'column', alignItems:'center' }}>
        <img src="/xoxoday-logo.svg" alt="Xoxoday" style={{ height:28, width:'auto', marginBottom:16 }} />
        <h1 style={{ fontSize:20, fontWeight:700, color:'#06182D', letterSpacing:-.3, marginBottom:4 }}>Sign in</h1>
        <p style={{ fontSize:13, color:'#4C5A70' }}>Gift Card Store</p>
      </div>

      {/* Form card */}
      <div style={{ margin:'24px 20px 0', background:'#fff', borderRadius:20, border:'1px solid #E2E8F0', padding:'20px 20px 4px' }}>
        <form onSubmit={handleLogin}>
          <Field label="Email" value="demo@company.com" />
          <Field label="Password" value="••••••••••••" />
          <div style={{ marginBottom: phase !== 'idle' ? 6 : 20 }}>
            {phase === 'idle' && (
              <button type="submit" style={{
                width:'100%', padding:'13px 0', borderRadius:12,
                background:'#0A51E8', color:'#fff', fontSize:14, fontWeight:600,
                border:'none', cursor:'pointer',
              }}>
                Sign In
              </button>
            )}
            {phase === 'signing' && (
              <div style={{
                width:'100%', padding:'13px 0', borderRadius:12,
                background:'#0A51E8', color:'#fff', fontSize:14, fontWeight:600,
                display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              }}>
                <svg className="spinner" style={{width:15,height:15}} viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.35)" strokeWidth="3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
                </svg>
                Signing in…
              </div>
            )}
            {phase === 'signed' && (
              <div style={{
                width:'100%', padding:'13px 0', borderRadius:12,
                background:'#4EAE8A', color:'#fff', fontSize:14, fontWeight:600,
                display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8l4 4 6-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Signed In
              </div>
            )}
            {phase === 'oauth' && <OAuthSteps step={step} />}
            {phase === 'ready' && (
              <div style={{
                width:'100%', padding:'13px 0', borderRadius:12,
                background:'#4EAE8A', color:'#fff', fontSize:14, fontWeight:600,
                display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8l4 4 6-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                API Ready
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

/* ── Employee / Loyalty Login ──────────────────────────── */
function EmployeeLogin({ onNavigate }) {
  const [phase, setPhase] = useState('idle')

  const handleLogin = async (e) => {
    e.preventDefault()
    setPhase('signing')
    await new Promise(r => setTimeout(r, 900))
    setPhase('done')
    setTimeout(() => onNavigate('dashboard'), 700)
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#F8FAFC' }}>
      <div style={{ paddingTop: 52 }} />

      {/* Logo area */}
      <div style={{ padding:'28px 24px 0', display:'flex', flexDirection:'column', alignItems:'center' }}>
        <div style={{
          width:52, height:52, borderRadius:16, marginBottom:14,
          background:'#EFF6FF', border:'1px solid #BFDBFE',
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:24,
        }}>🏆</div>
        <h1 style={{ fontSize:20, fontWeight:700, color:'#06182D', letterSpacing:-.3, marginBottom:4 }}>Rewards Hub</h1>
        <p style={{ fontSize:13, color:'#4C5A70' }}>Acme Corporation · Employee Portal</p>
      </div>

      {/* Form card */}
      <div style={{ margin:'24px 20px 0', background:'#fff', borderRadius:20, border:'1px solid #E2E8F0', padding:'20px 20px 4px' }}>
        <form onSubmit={handleLogin}>
          <Field label="Employee ID" value="EMP-20241-SARAH" />
          <Field label="Password" value="••••••••••••" />
          <div style={{ marginBottom:20 }}>
            {phase === 'idle' && (
              <button type="submit" style={{
                width:'100%', padding:'13px 0', borderRadius:12,
                background:'#0A51E8', color:'#fff', fontSize:14, fontWeight:600,
                border:'none', cursor:'pointer',
              }}>
                Access My Rewards
              </button>
            )}
            {phase === 'signing' && (
              <div style={{
                width:'100%', padding:'13px 0', borderRadius:12,
                background:'#0A51E8', color:'#fff', fontSize:14, fontWeight:600,
                display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              }}>
                <svg className="spinner" style={{width:15,height:15}} viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.35)" strokeWidth="3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
                </svg>
                Signing in…
              </div>
            )}
            {phase === 'done' && (
              <div style={{
                width:'100%', padding:'13px 0', borderRadius:12,
                background:'#4EAE8A', color:'#fff', fontSize:14, fontWeight:600,
                display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8l4 4 6-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Welcome back, Sarah!
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

/* ── Export ────────────────────────────────────────────── */
export default function LoginScreen({ onNavigate, mode }) {
  if (mode === 'loyalty') return <EmployeeLogin onNavigate={onNavigate} />
  return <B2CLogin onNavigate={onNavigate} />
}
