import { useState, useEffect } from 'react'
import { useApiLog } from '../../context/ApiLogContext'

/* ─── Journey ───────────────────────────────────────────── */
const JOURNEY = [
  { id: 'auth',     label: 'Auth',     icon: '🔐', color: '#0A51E8', calls: ['validateToken','refreshToken'] },
  { id: 'browse',   label: 'Browse',   icon: '🛍️', color: '#2563EB', calls: ['getFilters','getVouchers','getBalance'] },
  { id: 'order',    label: 'Order',    icon: '🛒', color: '#ED7B30', calls: ['placeOrder'] },
  { id: 'delivery', label: 'Delivery', icon: '📦', color: '#4EAE8A', calls: ['getOrderDetails'] },
  { id: 'history',  label: 'History',  icon: '📋', color: '#4C5A70', calls: ['getOrderHistory','paymentHistory'] },
]

function getStep(q) { return JOURNEY.find(s => s.calls.includes(q)) }

/* ─── getVouchers step animation ────────────────────────── */
const VOUCHER_STEPS = [
  { icon: '🔍', label: 'Querying gift card catalog…' },
  { icon: '🖼️', label: 'Fetching product images…' },
  { icon: '📋', label: 'Loading metadata & pricing…' },
  { icon: '⚙️', label: 'Applying filters & sort…' },
  { icon: '✅', label: 'Building catalog response…' },
]

function GetVouchersLoading() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const timers = [0, 700, 1400, 2100, 2800].map((d, i) => setTimeout(() => setStep(i), d))
    return () => timers.forEach(clearTimeout)
  }, [])
  return (
    <div style={{ padding:'14px', borderRadius:12, background:'#EFF6FF', border:'1.5px solid #BFDBFE', display:'flex', flexDirection:'column', gap:9 }}>
      <p style={{ fontSize:12, fontWeight:700, color:'#0A51E8' }}>📦 Loading catalog…</p>
      {VOUCHER_STEPS.map((s, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', gap:10, opacity: i <= step ? 1 : 0.3, transition:'opacity .35s' }}>
          <div style={{
            width:20, height:20, borderRadius:'50%', flexShrink:0,
            display:'flex', alignItems:'center', justifyContent:'center',
            background: i < step ? 'rgba(78,174,138,.15)' : i === step ? '#EFF6FF' : '#f1f5f9',
            border: `2px solid ${i < step ? '#4EAE8A' : i === step ? '#0A51E8' : '#e2e8f0'}`,
            fontSize:10,
          }}>
            {i < step ? '✓' : i === step
              ? <svg className="spinner" style={{ width:9, height:9 }} viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="rgba(10,81,232,.3)" strokeWidth="3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#0A51E8" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              : ''}
          </div>
          <span style={{ fontSize:12, color: i <= step ? '#06182D' : '#94a3b8', fontWeight: i === step ? 600 : 400 }}>
            {s.icon} {s.label}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ─── placeOrder step animation ─────────────────────────── */
const ORDER_STEPS = [
  { icon: '💳', label: 'Checking prefunded wallet balance…' },
  { icon: '💰', label: 'Deducting amount from Xoxoday account…' },
  { icon: '🎟️', label: 'Generating unique voucher code…' },
  { icon: '📧', label: 'Delivering voucher to recipient email…' },
]

function PlaceOrderLoading() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const timers = [0, 800, 1700, 2600].map((d, i) => setTimeout(() => setStep(i), d))
    return () => timers.forEach(clearTimeout)
  }, [])
  return (
    <div style={{ padding:'14px', borderRadius:12, background:'#EFF6FF', border:'1.5px solid #BFDBFE', display:'flex', flexDirection:'column', gap:9 }}>
      <p style={{ fontSize:12, fontWeight:700, color:'#0A51E8' }}>⚙️ Processing your order…</p>
      {ORDER_STEPS.map((s, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', gap:10, opacity: i <= step ? 1 : 0.3, transition:'opacity .4s' }}>
          <div style={{
            width:20, height:20, borderRadius:'50%', flexShrink:0,
            display:'flex', alignItems:'center', justifyContent:'center',
            background: i < step ? 'rgba(78,174,138,.15)' : i === step ? '#EFF6FF' : '#f1f5f9',
            border: `2px solid ${i < step ? '#4EAE8A' : i === step ? '#0A51E8' : '#e2e8f0'}`,
            fontSize:10,
          }}>
            {i < step ? '✓' : i === step
              ? <svg className="spinner" style={{ width:9, height:9 }} viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="rgba(10,81,232,.3)" strokeWidth="3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#0A51E8" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              : ''}
          </div>
          <span style={{ fontSize:12, color: i <= step ? '#06182D' : '#94a3b8', fontWeight: i === step ? 600 : 400 }}>
            {s.icon} {s.label}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ─── Brief explanations ─────────────────────────────────── */
function getExplanation(queryName, request, response) {
  const vars   = request?.variables?.data || {}
  const body   = response?.data || {}

  switch (queryName) {
    case 'validateToken':
    case 'refreshToken':
      return {
        headline: '🔐 Authentication successful',
        detail: 'Your Client ID and Secret were exchanged for a Bearer token. This token is attached to every subsequent API call so Xoxoday can identify your company account.',
        highlight: null,
        alert: null,
      }

    case 'getFilters':
      return {
        headline: '🗂️ Catalog filters loaded',
        detail: 'Returns all available filter options — categories, countries, denomination ranges. Your UI builds filter chips dynamically from this response so they always reflect what\'s in the catalog.',
        highlight: null,
        alert: null,
      }

    case 'getVouchers': {
      const total = body.getVouchers?.totalCount ?? '–'
      const cat   = (vars.filters || []).find(f => f.filterGroupCode === 'CATEGORY')
      return {
        headline: `🛍️ ${total} gift cards returned`,
        detail: `Catalog fetched${cat ? ` filtered by "${cat.filterCode}"` : ''}. Each product includes denominations, brand colors, imagery, and terms. Paginate with \`page\` and \`limit\` to load more.`,
        highlight: null,
        alert: null,
      }
    }

    case 'getBalance': {
      const bal = body.getBalance?.balance
      return {
        headline: '💳 Wallet balance checked',
        detail: 'Xoxoday works on a prefunding model — your company tops up a wallet in advance. This call checks available credit before placing an order. If the balance is insufficient, the order will be rejected.',
        highlight: bal != null ? { label: 'Available Balance', value: `$${bal.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD` } : null,
        alert: '⚠️ Xoxoday is prepay, not post-pay. Always verify wallet balance before calling placeOrder.',
      }
    }

    case 'placeOrder': {
      const placed  = body.placeOrder || {}
      const voucher = placed.vouchers?.[0]
      return {
        headline: `🛒 Order placed — voucher delivered`,
        detail: `Xoxoday debited your wallet and instantly generated the voucher. The redemption link is in this response — show it to the user immediately, no extra API call needed.`,
        highlight: voucher?.redemptionUrl ? { label: '✅ Redemption Link (in this response)', value: voucher.redemptionUrl } : null,
        alert: '⚠️ No cancellation API — once placed, orders cannot be reversed. Validate all details before calling placeOrder.',
      }
    }

    case 'getOrderDetails': {
      const det = body.getOrderDetails || {}
      return {
        headline: '📦 Delivery confirmed',
        detail: `Order ${det.orderId || ''} is ${det.status || 'DELIVERED'}. Voucher codes and redemption URLs are available in this response. Use this endpoint to verify delivery, resend vouchers, or display order status to the customer.`,
        highlight: det.status ? { label: 'Delivery Status', value: det.status } : null,
        alert: null,
      }
    }

    case 'getOrderHistory': {
      const orders = body.getOrderHistory?.orders || []
      return {
        headline: `📋 ${orders.length} orders in history`,
        detail: 'Paginated list of all past orders — product, denomination, recipient, and status. Power a "My Orders" page or export for reporting.',
        highlight: null,
        alert: null,
      }
    }

    case 'paymentHistory': {
      const txns = body.paymentHistory?.transactions || []
      return {
        headline: `💰 ${txns.length} wallet transactions`,
        detail: 'All credits (top-ups) and debits (orders) on the Xoxoday wallet. Use for finance reconciliation and spend reporting.',
        highlight: null,
        alert: null,
      }
    }

    default:
      return { headline: queryName, detail: '', highlight: null, alert: null }
  }
}

/* ─── Capabilities ───────────────────────────────────────── */
const CAPABILITIES = {
  validateToken: [
    { icon: '🔄', title: 'Auto Token Refresh',       param: 'grant_type: "refresh_token"',    desc: 'Refresh before expiry to maintain seamless sessions without re-login' },
    { icon: '🏢', title: 'Multi-Tenant / White-label', param: 'client_id per company',          desc: 'Each client_id maps to a separate Xoxoday account' },
  ],
  refreshToken: [
    { icon: '🔄', title: 'Auto Token Refresh', param: 'grant_type: "refresh_token"', desc: 'Refresh before expiry to maintain seamless sessions' },
  ],
  getFilters: [
    { icon: '🌍', title: 'Country-Specific Catalog', param: 'countryCode: "US"',            desc: 'Filter options and brand availability vary by country' },
    { icon: '🏷️', title: 'Switch Category Type',     param: 'categoryType: "merchandise"',  desc: 'Same API serves merchandise, experiences, and lounge access' },
  ],
  getVouchers: [
    { icon: '🔎', title: 'Search by Brand',      param: 'searchValue: "Amazon"',          desc: 'Instant brand search for users' },
    { icon: '↕️', title: 'Sort',                  param: 'sort: "price_asc"',              desc: 'Sort by price, popularity, or name' },
    { icon: '🌐', title: 'Country Filter',        param: 'filters[countryCode]: "GB"',     desc: 'Show only cards redeemable in a specific country' },
    { icon: '📄', title: 'Pagination',            param: 'page: 2, limit: 20',             desc: 'Infinite scroll — load more as user browses' },
  ],
  getBalance: [
    { icon: '🔔', title: 'Low Balance Alerts',   param: 'webhook on low balance',          desc: 'Get notified before wallet runs out — prevent order failures' },
    { icon: '💱', title: 'Multi-Currency',        param: 'currencyCode: "EUR"',             desc: 'Check balance in any supported currency' },
  ],
  placeOrder: [
    { icon: '📦', title: 'Bulk Orders',           param: 'quantity: 50',                   desc: 'Send 50 gift cards in one API call — for campaigns and rewards' },
    { icon: '📱', title: 'SMS Delivery',           param: 'notifyThrough: "sms"',           desc: 'Deliver voucher codes via SMS instead of email' },
    { icon: '🏷️', title: 'Custom Reference ID',   param: 'referenceId: "INV-2024-001"',    desc: 'Attach your internal order ID for reconciliation' },
    { icon: '🎁', title: 'Gift Message',           param: 'message: "Happy Birthday!"',     desc: 'Add a personalised message to the delivery email' },
    { icon: '⏰', title: 'Scheduled Delivery',     param: 'scheduledAt: "2024-12-25"',      desc: 'Queue orders to deliver on a future date' },
  ],
  getOrderDetails: [
    { icon: '📧', title: 'Resend Voucher',        param: 'resend: true',                   desc: 'Trigger re-delivery if recipient missed the email' },
    { icon: '🔗', title: 'Activation URL',         param: '→ activationUrl in response',    desc: 'Click-to-activate link for frictionless redemption' },
  ],
  getOrderHistory: [
    { icon: '📅', title: 'Date Range',            param: 'startDate / endDate',            desc: 'Pull orders for any time period' },
    { icon: '🔍', title: 'Status Filter',          param: 'status: "delivered"',            desc: 'Filter by delivered, pending, or failed' },
    { icon: '👤', title: 'Recipient Filter',       param: 'email: "user@co.com"',           desc: 'Find all orders for a specific recipient' },
  ],
  paymentHistory: [
    { icon: '📅', title: 'Date Range',            param: 'startDate / endDate',            desc: 'Pull transactions for any billing period' },
    { icon: '📊', title: 'Export',                 param: 'format: "csv"',                  desc: 'Download data for accounting or ERP systems' },
  ],
}

/* ─── JSON renderer (fully expanded) ────────────────────── */
function JVal({ v }) {
  if (v === null)             return <span style={{ color:'#94a3b8' }}>null</span>
  if (typeof v === 'boolean') return <span style={{ color:'#fbbf24' }}>{String(v)}</span>
  if (typeof v === 'number')  return <span style={{ color:'#f87171' }}>{v}</span>
  if (typeof v === 'string') {
    const d = v.length > 90 ? v.slice(0,90)+'…' : v
    return <span style={{ color:'#86efac' }}>"{d}"</span>
  }
  if (Array.isArray(v)) {
    if (!v.length) return <span style={{ color:'#94a3b8' }}>[]</span>
    return (
      <span>
        <span style={{ color:'#94a3b8' }}>[</span>
        <div style={{ paddingLeft:16 }}>
          {v.map((item,i) => (
            <div key={i}><JVal v={item} />{i < v.length-1 && <span style={{color:'#64748b'}}>,</span>}</div>
          ))}
        </div>
        <span style={{ color:'#94a3b8' }}>]</span>
      </span>
    )
  }
  if (typeof v === 'object') {
    const keys = Object.keys(v)
    if (!keys.length) return <span style={{ color:'#94a3b8' }}>{'{}'}</span>
    return (
      <span>
        <span style={{ color:'#94a3b8' }}>{'{'}</span>
        <div style={{ paddingLeft:16 }}>
          {keys.map((k,i) => (
            <div key={k}>
              <span style={{ color:'#93c5fd' }}>"{k}"</span>
              <span style={{ color:'#64748b' }}>: </span>
              <JVal v={v[k]} />
              {i < keys.length-1 && <span style={{color:'#64748b'}}>,</span>}
            </div>
          ))}
        </div>
        <span style={{ color:'#94a3b8' }}>{'}'}</span>
      </span>
    )
  }
  return <span style={{ color:'#e2e8f0' }}>{String(v)}</span>
}

function JsonBlock({ data }) {
  const [copied, setCopied] = useState(false)
  if (!data) return null
  return (
    <div style={{ position:'relative' }}>
      <button onClick={() => { navigator.clipboard.writeText(JSON.stringify(data,null,2)); setCopied(true); setTimeout(()=>setCopied(false),1500) }}
        style={{ position:'absolute', top:8, right:8, zIndex:1, background:'rgba(71,85,105,.7)', border:'none', borderRadius:5, color: copied?'#86efac':'#94a3b8', fontSize:10, padding:'2px 8px', cursor:'pointer' }}>
        {copied ? '✓' : 'copy'}
      </button>
      <div style={{ background:'#0f172a', borderRadius:10, padding:'12px 14px', fontSize:11, fontFamily:'monospace', lineHeight:1.75, overflowX:'auto' }} className="api-scroll">
        <JVal v={data} />
      </div>
    </div>
  )
}

/* ─── Main ───────────────────────────────────────────────── */
export default function ApiInspector() {
  const { currentCall, history, clearHistory } = useApiLog()
  const [showRequest, setShowRequest] = useState(false)

  const currentStep      = currentCall ? getStep(currentCall.queryName) : null
  const completedStepIds = new Set(history.map(c => getStep(c.queryName)?.id).filter(Boolean))

  const callId = currentCall?.id
  const [lastCallId, setLastCallId] = useState(null)
  if (callId !== lastCallId) { setLastCallId(callId); setShowRequest(false) }

  const exp  = currentCall ? getExplanation(currentCall.queryName, currentCall.request, currentCall.response) : null
  const caps = currentCall ? (CAPABILITIES[currentCall.queryName] || []) : []

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#ffffff', color:'#1e293b' }}>

      {/* Header */}
      <div style={{ flexShrink:0, padding:'14px 16px 10px', borderBottom:'1px solid #e2e8f0', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div style={{ width:8, height:8, borderRadius:'50%', background:'#0A51E8', boxShadow:'0 0 0 3px rgba(10,81,232,.2)' }} />
          <span style={{ color:'#06182D', fontWeight:700, fontSize:14 }}>API Inspector</span>
        </div>
        {history.length > 0 && (
          <button onClick={clearHistory} style={{ background:'none', border:'none', color:'#94a3b8', fontSize:12, cursor:'pointer' }}>Clear</button>
        )}
      </div>

      {/* Endpoint */}
      <div style={{ flexShrink:0, padding:'7px 16px', background:'#f8fafc', borderBottom:'1px solid #e2e8f0', display:'flex', alignItems:'center', gap:8 }}>
        <span style={{ background:'#0A51E8', color:'#fff', fontSize:10, fontWeight:800, padding:'2px 8px', borderRadius:5, letterSpacing:.5, flexShrink:0 }}>POST</span>
        <span style={{ fontFamily:'monospace', fontSize:11, color:'#94a3b8' }}>
          accounts.xoxoday.com<span style={{ color:'#475569' }}>/chef/v1/oauth/api</span>
        </span>
      </div>

      {/* Journey */}
      <div style={{ flexShrink:0, padding:'12px 16px 10px', borderBottom:'1px solid #e2e8f0' }}>
        <p style={{ fontSize:10, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'.8px', marginBottom:8 }}>API Flow</p>
        <div style={{ position:'relative' }}>
          <div style={{ position:'absolute', top:16, left:16, right:16, height:2, background:'#f1f5f9', zIndex:0 }} />
          <div style={{ display:'flex', justifyContent:'space-between', position:'relative', zIndex:1 }}>
            {JOURNEY.map(step => {
              const isCurrent   = currentStep?.id === step.id
              const isCompleted = completedStepIds.has(step.id) && !isCurrent
              return (
                <div key={step.id} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4, flex:1 }}>
                  <div style={{
                    width:32, height:32, borderRadius:'50%',
                    background: isCurrent ? step.color : isCompleted ? `${step.color}20` : '#f1f5f9',
                    border: `2px solid ${isCurrent ? step.color : isCompleted ? `${step.color}50` : '#e2e8f0'}`,
                    display:'flex', alignItems:'center', justifyContent:'center', fontSize:14,
                    boxShadow: isCurrent ? `0 0 14px ${step.color}40` : 'none',
                    transition:'all .3s',
                  }}>
                    {isCompleted ? <span style={{ fontSize:12, color:step.color }}>✓</span> : step.icon}
                  </div>
                  <p style={{ fontSize:9, fontWeight:700, textAlign:'center', textTransform:'uppercase', letterSpacing:'.3px', lineHeight:1.2, maxWidth:52,
                    color: isCurrent ? step.color : isCompleted ? step.color : '#cbd5e1',
                  }}>{step.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="api-scroll" style={{ flex:1, overflowY:'auto', minHeight:0 }}>
        {!currentCall ? (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100%', gap:10, padding:24, textAlign:'center' }}>
            <span style={{ fontSize:44, opacity:.15 }}>⚡</span>
            <p style={{ color:'#475569', fontSize:13, fontWeight:600 }}>Waiting for API calls</p>
            <p style={{ color:'#94a3b8', fontSize:11, lineHeight:1.7 }}>
              Interact with the demo on the left.<br/>
              Every action triggers a real Xoxoday API call,<br/>explained here in plain English.
            </p>
          </div>
        ) : (
          <div style={{ padding:'14px 16px', display:'flex', flexDirection:'column', gap:12 }}>

            {/* Call badge */}
            <div style={{
              background:'#f8fafc', borderRadius:12, padding:'10px 14px',
              border:`1.5px solid ${currentStep ? currentStep.color+'30' : '#e2e8f0'}`,
              display:'flex', alignItems:'center', justifyContent:'space-between',
            }}>
              <div>
                <p style={{ fontFamily:'monospace', fontSize:12, color: currentStep?.color || '#0A51E8', fontWeight:700 }}>{currentCall.queryName}</p>
                <p style={{ fontFamily:'monospace', fontSize:10, color:'#94a3b8', marginTop:2 }}>plumProAPI.mutation.{currentCall.queryName}</p>
              </div>
              <div style={{ textAlign:'right' }}>
                {currentCall.active ? (
                  <div style={{ display:'flex', alignItems:'center', gap:5, color:'#0A51E8' }}>
                    <svg className="spinner" style={{ width:12, height:12 }} viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="rgba(10,81,232,.25)" strokeWidth="3"/>
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="#0A51E8" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                    <span style={{ fontSize:11 }}>Pending…</span>
                  </div>
                ) : (
                  <>
                    <span style={{ fontSize:11, fontWeight:700, padding:'2px 8px', borderRadius:6,
                      background: currentCall.status===200 ? 'rgba(78,174,138,.15)' : 'rgba(204,65,65,.15)',
                      color: currentCall.status===200 ? '#4EAE8A' : '#CC4141',
                    }}>{currentCall.status} {currentCall.status===200?'OK':'ERR'}</span>
                    <p style={{ fontSize:10, color:'#94a3b8', marginTop:2 }}>{currentCall.duration}</p>
                  </>
                )}
              </div>
            </div>

            {/* placeOrder steps animation */}
            {currentCall.active && currentCall.queryName === 'placeOrder' && <PlaceOrderLoading />}

            {/* getVouchers steps animation */}
            {currentCall.active && currentCall.queryName === 'getVouchers' && <GetVouchersLoading />}

            {/* Generic loading */}
            {currentCall.active && currentCall.queryName !== 'placeOrder' && currentCall.queryName !== 'getVouchers' && (
              <div style={{ display:'flex', alignItems:'center', gap:10, padding:'12px 14px', borderRadius:10, background:'#f8fafc', border:'1px solid #e2e8f0' }}>
                <svg className="spinner" style={{ width:14, height:14, flexShrink:0 }} viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="rgba(10,81,232,.2)" strokeWidth="3"/>
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#0A51E8" strokeWidth="3" strokeLinecap="round"/>
                </svg>
                <span style={{ color:'#64748b', fontSize:12 }}>Fetching from Xoxoday API…</span>
              </div>
            )}

            {/* Explanation + response after call completes */}
            {!currentCall.active && exp && (
              <>
                {/* What's happening */}
                <div style={{
                  padding:'12px 14px', borderRadius:12,
                  background: currentStep ? `${currentStep.color}0d` : '#f8fafc',
                  border: `1.5px solid ${currentStep ? currentStep.color+'25' : '#e2e8f0'}`,
                }}>
                  <p style={{ color: currentStep?.color || '#1e293b', fontSize:13, fontWeight:700, marginBottom:5 }}>{exp.headline}</p>
                  <p style={{ color:'#475569', fontSize:12, lineHeight:1.7 }}>{exp.detail}</p>
                </div>

                {/* Alert */}
                {exp.alert && (
                  <div style={{ padding:'10px 12px', borderRadius:10, background:'#fffbeb', border:'1.5px solid #fde68a' }}>
                    <p style={{ fontSize:12, color:'#92400e', lineHeight:1.6 }}>{exp.alert}</p>
                  </div>
                )}

                {/* Voucher / balance highlight */}
                {exp.highlight && (
                  <div style={{ padding:'10px 12px', borderRadius:10, background:'#f0fdf4', border:'1.5px solid #86efac', display:'flex', flexDirection:'column', gap:3 }}>
                    <p style={{ fontSize:10, fontWeight:700, color:'#16a34a', textTransform:'uppercase', letterSpacing:'.6px' }}>{exp.highlight.label}</p>
                    <code style={{ fontSize:11, fontFamily:'monospace', color:'#15803d', wordBreak:'break-all', lineHeight:1.5 }}>{exp.highlight.value}</code>
                  </div>
                )}

                {/* Divider */}
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <div style={{ flex:1, height:1, background:'#e2e8f0' }} />
                  <span style={{ fontSize:10, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'.8px', flexShrink:0 }}>API Response</span>
                  <div style={{ flex:1, height:1, background:'#e2e8f0' }} />
                </div>

                {/* Response — fully expanded */}
                <JsonBlock data={currentCall.response} />

                {/* Capabilities */}
                {caps.length > 0 && (
                  <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                    <p style={{ fontSize:10, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'.8px' }}>🚀 More You Can Do With This API</p>
                    {caps.map((cap, i) => (
                      <div key={i} style={{ padding:'9px 12px', borderRadius:10, background:'#fafafa', border:'1px solid #e2e8f0' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:3 }}>
                          <span>{cap.icon}</span>
                          <span style={{ fontSize:12, fontWeight:700, color:'#1e293b' }}>{cap.title}</span>
                        </div>
                        <p style={{ fontSize:11, color:'#64748b', lineHeight:1.5, paddingLeft:22, marginBottom:5 }}>{cap.desc}</p>
                        <div style={{ paddingLeft:22 }}>
                          <code style={{ fontSize:10, fontFamily:'monospace', background:'#EFF6FF', color:'#0A51E8', padding:'2px 8px', borderRadius:5, border:'1px solid #BFDBFE' }}>
                            {cap.param}
                          </code>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Request toggle */}
                <div style={{ borderTop:'1px solid #f1f5f9', paddingTop:10 }}>
                  <button onClick={() => setShowRequest(r => !r)}
                    style={{ background:'none', border:'none', cursor:'pointer', color:'#94a3b8', fontSize:11, display:'flex', alignItems:'center', gap:4 }}>
                    {showRequest ? '▾' : '▸'} View Request Body
                  </button>
                  {showRequest && <div style={{ marginTop:8 }}><JsonBlock data={currentCall.request} /></div>}
                </div>

                <p style={{ fontSize:10, color:'#cbd5e1', fontFamily:'monospace' }}>
                  {new Date(currentCall.timestamp).toLocaleTimeString()} · {currentCall.duration}
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ flexShrink:0, padding:'8px 16px', borderTop:'1px solid #f1f5f9' }}>
        <a href="https://developers.xoxoday.com/reference/giftcard-api" target="_blank" rel="noopener noreferrer"
          style={{ fontSize:11, color:'#94a3b8', textDecoration:'none' }}>📖 Full API Docs →</a>
      </div>
    </div>
  )
}
