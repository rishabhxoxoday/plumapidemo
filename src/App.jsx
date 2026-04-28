import { useState, useEffect, useCallback, useRef } from 'react'
import { ApiLogProvider }    from './context/ApiLogContext'
import { useMockApi }        from './hooks/useMockApi'
import { useApiLog }         from './context/ApiLogContext'
import PhoneMockup           from './components/layout/PhoneMockup'
import ApiInspector          from './components/inspector/ApiInspector'
import LoginScreen           from './components/screens/LoginScreen'
import CatalogScreen         from './components/screens/CatalogScreen'
import ProductDetailScreen   from './components/screens/ProductDetailScreen'
import OrderFormScreen       from './components/screens/OrderFormScreen'
import OrderSuccessScreen    from './components/screens/OrderSuccessScreen'
import VoucherClaimScreen    from './components/screens/VoucherClaimScreen'
import OrderHistoryScreen       from './components/screens/OrderHistoryScreen'
import PointsDashboardScreen   from './components/screens/PointsDashboardScreen'

/* ── Mode toggle ─────────────────────────────── */
function ModeToggle({ mode, onChange }) {
  return (
    <div style={{
      display:'flex', background:'rgba(255,255,255,.1)', borderRadius:40,
      padding:3, gap:2,
    }}>
      {[
        { id:'b2c',     label:'B2C Store',  icon:'🛒' },
        { id:'loyalty', label:'Loyalty',    icon:'🎁' },
      ].map(m => (
        <button key={m.id} onClick={() => onChange(m.id)} style={{
          display:'flex', alignItems:'center', gap:6,
          padding:'6px 14px', borderRadius:36, border:'none', cursor:'pointer',
          background: mode===m.id ? '#fff' : 'transparent',
          color:      mode===m.id ? '#0A51E8' : 'rgba(255,255,255,.7)',
          fontSize:13, fontWeight:700,
          boxShadow:  mode===m.id ? '0 2px 10px rgba(0,0,0,.2)' : 'none',
          transition: 'all .2s',
        }}>
          <span>{m.icon}</span><span>{m.label}</span>
        </button>
      ))}
    </div>
  )
}

/* ── Mobile API overlay ──────────────────────── */
function MobileApiBtn() {
  const { currentCall, history } = useApiLog()
  const [show, setShow] = useState(false)

  return (
    <>
      <button onClick={() => setShow(true)} style={{
        position:'fixed', bottom:20, right:16, zIndex:100,
        display:'flex', alignItems:'center', gap:7,
        padding:'10px 18px', borderRadius:30, border:'none', cursor:'pointer',
        background:'linear-gradient(135deg,#0A51E8,#2563EB)',
        color:'#fff', fontSize:13, fontWeight:700,
        boxShadow:'0 4px 20px rgba(10,81,232,.5)',
        animation: currentCall?.active ? 'none' : undefined,
      }}>
        ⚡ API
        {history.length > 0 && (
          <span style={{ background:'rgba(255,255,255,.25)', borderRadius:20, padding:'1px 7px', fontSize:11 }}>
            {history.length}
          </span>
        )}
      </button>

      {show && (
        <div style={{
          position:'fixed', inset:0, zIndex:200,
          display:'flex', flexDirection:'column',
          background:'#0f172a',
        }}>
          <div style={{ padding:'14px 16px', borderBottom:'1px solid rgba(255,255,255,.06)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ color:'#f1f5f9', fontWeight:700, fontSize:15 }}>API Inspector</span>
            <button onClick={() => setShow(false)} style={{ background:'rgba(255,255,255,.1)', border:'none', borderRadius:'50%', width:30, height:30, color:'#fff', cursor:'pointer', fontSize:16 }}>✕</button>
          </div>
          <div style={{ flex:1, overflow:'hidden' }}>
            <ApiInspector />
          </div>
        </div>
      )}
    </>
  )
}

/* ── Landing hero ────────────────────────────── */
function LandingHero({ mode, onGetStarted }) {
  const isB2C   = mode === 'b2c'
  const accent  = '#0A51E8'
  const badgeBg = 'rgba(10,81,232,.08)'
  const badgeBd = 'rgba(10,81,232,.2)'
  const pillBg  = 'rgba(10,81,232,.06)'
  const pillBd  = 'rgba(10,81,232,.15)'
  const shadow  = '0 10px 36px rgba(10,81,232,.28)'

  const pills = isB2C
    ? ['🗂️  Dynamic gift card catalog', '💳  Pre-funded wallet checkout', '📧  Instant voucher delivery']
    : ['🏆  Employee rewards dashboard', '💱  Points-to-value conversion', '🎁  500+ global gift cards']

  return (
    <div style={{ textAlign:'center', maxWidth:580, padding:'0 24px' }}>
      {/* Logo — above the card */}
      <img src="/xoxoday-logo.svg" alt="Xoxoday" style={{ height:56, width:'auto', display:'block', margin:'0 auto 32px' }} />

      {/* Card */}
      <div style={{
        background:'#fff',
        border:'1px solid #e2e8f0',
        borderRadius:24,
        boxShadow:'0 4px 40px rgba(0,0,0,.07)',
        padding:'48px 52px',
      }}>

      {/* Mode badge */}
      <div style={{ display:'inline-flex', alignItems:'center', gap:7, background:badgeBg, borderRadius:20, padding:'6px 18px', border:`1px solid ${badgeBd}`, marginBottom:24 }}>
        <span>{isB2C ? '🛒' : '🎁'}</span>
        <span style={{ fontSize:12, fontWeight:700, color:accent, letterSpacing:'.6px' }}>
          {isB2C ? 'B2C GIFT CARD STORE' : 'LOYALTY REDEMPTION'}
        </span>
      </div>

      {/* Headline */}
      <h1 style={{ fontSize:40, fontWeight:800, color:'#06182D', letterSpacing:-.8, lineHeight:1.18, marginBottom:18 }}>
        {isB2C ? 'Building a gift card storefront?' : 'Running a loyalty rewards program?'}
      </h1>

      {/* Sub */}
      <p style={{ fontSize:16, color:'#4C5A70', lineHeight:1.75, maxWidth:430, margin:'0 auto 32px' }}>
        {isB2C
          ? 'See exactly how Xoxoday APIs power browse, checkout, and instant voucher delivery — live in your browser.'
          : 'Let employees redeem earned points for 500+ global gift cards, powered by the same APIs as B2C stores.'}
      </p>

      {/* Feature pills */}
      <div style={{ display:'flex', justifyContent:'center', gap:10, flexWrap:'wrap', marginBottom:40 }}>
        {pills.map(p => (
          <div key={p} style={{ background:pillBg, border:`1px solid ${pillBd}`, borderRadius:20, padding:'8px 18px', fontSize:13, color:'#334155', fontWeight:500 }}>
            {p}
          </div>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={onGetStarted}
        onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow=shadow.replace('.28)','.42)') }}
        onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow=shadow }}
        style={{
          padding:'15px 48px', borderRadius:14, border:'none', cursor:'pointer',
          background:accent, color:'#fff', fontSize:16, fontWeight:700,
          boxShadow:shadow, transition:'transform .18s, box-shadow .18s',
          display:'inline-flex', alignItems:'center', gap:10,
        }}>
        Get Started <span style={{ fontSize:20, lineHeight:1 }}>→</span>
      </button>

      <p style={{ marginTop:18, fontSize:12, color:'#94a3b8' }}>
        Interactive demo · No signup required · Exact API payloads
      </p>
      </div>{/* end card */}
    </div>
  )
}

/* ── Main demo app ───────────────────────────── */
function DemoApp() {
  const { call, callAuth } = useMockApi()
  const [mode, setMode]     = useState('b2c')
  const [screen, setScreen] = useState('landing')
  const [data, setData]     = useState({})
  const [stack, setStack]   = useState([])
  const [balance, setBalance] = useState(null)
  const [points, setPoints]   = useState(null)

  const navigate = useCallback((to, d = {}) => {
    setStack(s => [...s, { screen, data }])
    setScreen(to)
    setData(d)
  }, [screen, data])

  const goBack = useCallback(() => {
    const prev = stack[stack.length - 1]
    if (!prev) return
    setStack(s => s.slice(0, -1))
    setScreen(prev.screen)
    setData(prev.data)
  }, [stack])

  const switchMode = (m) => {
    setMode(m)
    setStack([])
    setBalance(null)
    setPoints(null)
    setScreen('landing')
    setData({})
  }

  // Balance is fetched in the order flow, not on catalog load

  const renderScreen = () => {
    const p = { onNavigate: navigate, onBack: goBack, screenData: data, mode }
    switch (screen) {
      case 'login':   return <LoginScreen   {...p} />
      case 'catalog': return <CatalogScreen {...p} balance={balance} points={points} />
      case 'product': return <ProductDetailScreen {...p} points={points} />
      case 'order':   return <OrderFormScreen     {...p} />
      case 'success': return <OrderSuccessScreen  {...p} />
      case 'voucher':    return <VoucherClaimScreen    {...p} />
      case 'history':    return <OrderHistoryScreen    {...p} />
      case 'dashboard':  return <PointsDashboardScreen {...p} />
      default:           return <CatalogScreen {...p} balance={balance} points={points} />
    }
  }

  return (
    <div style={{
      height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden',
      background: '#06182D',
    }}>
      {/* ── Header ── */}
      <div style={{
        flexShrink: 0,
        display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center',
        padding: '10px 20px',
        borderBottom: '1px solid rgba(255,255,255,.06)',
        backdropFilter: 'blur(20px)',
      }}>
        {/* Brand */}
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <img src="/xoxoday-logo.svg" alt="Xoxoday" style={{ height:28, width:'auto', filter:'brightness(0) invert(1)' }} />
          <div style={{ width:1, height:20, background:'rgba(255,255,255,.15)', marginLeft:4 }} />
          <p style={{ color:'rgba(255,255,255,.45)', fontSize:11 }}>Gift Card API Demo</p>
        </div>

        {/* Mode toggle */}
        <ModeToggle mode={mode} onChange={switchMode} />

        {/* Docs link */}
        <a href="https://developers.xoxoday.com/reference/giftcard-api" target="_blank" rel="noopener noreferrer"
          style={{ color:'rgba(255,255,255,.35)', fontSize:12, textDecoration:'none', display:'flex', alignItems:'center', gap:4, justifyContent:'flex-end' }}>
          <span>📖</span><span style={{ display: 'none' }}>Docs</span>
        </a>
      </div>

      {/* ── Body ── */}
      <div style={{ flex:1, display:'flex', overflow:'hidden', minHeight:0 }}>

        {screen === 'landing' ? (
          /* ── Landing: full-width hero, no phone, no inspector ── */
          <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', background:'#F1F5F9' }}>
            <LandingHero mode={mode} onGetStarted={() => setScreen('login')} />
          </div>
        ) : (
          <>
            {/* Left — phone (desktop only) */}
            <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', background:'#F8FAFC', overflow:'hidden' }}
              className="hidden-mobile">
              <div className="phone-scale-wrapper">
                <PhoneMockup>{renderScreen()}</PhoneMockup>
              </div>
            </div>

            {/* Left — full screen (mobile only) */}
            <div style={{ display:'none', flex:1, overflow:'hidden', minWidth:0 }}
              className="mobile-only">
              {renderScreen()}
              <MobileApiBtn />
            </div>

            {/* Right — API inspector */}
            <div style={{
              width: 420, flexShrink:0,
              borderLeft:'1px solid #e2e8f0',
              overflow:'hidden', display:'flex', flexDirection:'column',
            }}>
              <ApiInspector />
            </div>
          </>
        )}
      </div>

      {/* ── Bottom labels (desktop, hidden on landing) ── */}
      {screen !== 'landing' && (
        <div style={{
          flexShrink:0,
          display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'6px 20px',
          borderTop:'1px solid rgba(255,255,255,.04)',
        }}>
          <p style={{ color:'rgba(255,255,255,.2)', fontSize:11 }}>Interactive UI mockup</p>
          <p style={{ color:'rgba(255,255,255,.2)', fontSize:11 }}>Exact API payloads — request &amp; response</p>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <ApiLogProvider>
      <DemoApp />
    </ApiLogProvider>
  )
}
