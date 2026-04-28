import { useState, useEffect } from 'react'
import { useMockApi } from '../../hooks/useMockApi'

const STATUS = {
  DELIVERED: { bg:'rgba(78,174,138,.12)', color:'#2E8B6E', dot:'#4EAE8A' },
  PROCESSING: { bg:'#fef3c7', color:'#92400e', dot:'#d97706' },
  FAILED: { bg:'rgba(204,65,65,.12)', color:'#CC4141', dot:'#CC4141' },
}

export default function OrderHistoryScreen({ onBack, mode }) {
  const { call } = useMockApi()
  const [orders, setOrders]     = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading]   = useState(true)
  const [tab, setTab]           = useState('orders')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const [o, p] = await Promise.all([
        call('getOrderHistory', { page:1, limit:10 }),
        call('paymentHistory', { page:1, limit:10 }),
      ])
      setOrders(o.data.getOrderHistory.orders)
      setPayments(p.data.paymentHistory.transactions)
      setLoading(false)
    }
    load()
  }, [])

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'#f2f2f7' }}>
      {/* Header */}
      <div style={{ flexShrink:0, background:'#fff', paddingTop:52, paddingBottom:0, paddingLeft:16, paddingRight:16 }}>
        <button onClick={onBack} style={{
          display:'flex', alignItems:'center', gap:4, background:'rgba(116,116,128,.12)',
          border:'none', cursor:'pointer', padding:'5px 12px 5px 8px', borderRadius:20,
          fontSize:13, fontWeight:600, color:'#0A51E8', marginBottom:10,
        }}>‹ Catalog</button>
        <h1 style={{ fontSize:22, fontWeight:800, color:'#06182D', marginBottom:12 }}>
          {mode==='loyalty' ? 'Redemptions' : 'Order History'}
        </h1>

        {/* Tabs */}
        <div style={{ display:'flex', gap:4, borderBottom:'1px solid #f2f2f7' }}>
          {[
            { key:'orders', label: mode==='loyalty'?'Redemptions':'Orders' },
            { key:'payments', label:'Payments' },
          ].map(t => (
            <button key={t.key} onClick={()=>setTab(t.key)} style={{
              padding:'8px 16px', borderRadius:'10px 10px 0 0', border:'none', cursor:'pointer',
              background: tab===t.key ? '#f2f2f7' : 'transparent',
              fontSize:13, fontWeight:700,
              color: tab===t.key ? '#0A51E8' : '#4C5A70',
              borderBottom: tab===t.key ? '2px solid #0A51E8' : '2px solid transparent',
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="no-scrollbar" style={{ flex:1, overflowY:'auto', minHeight:0, padding:'10px 12px 20px' }}>
        {loading ? (
          [1,2,3].map(i => (
            <div key={i} style={{ background:'#fff', borderRadius:16, padding:'12px 14px', marginBottom:8, display:'flex', gap:12 }}>
              <div style={{ width:42,height:42,borderRadius:12,background:'#e5e5ea', flexShrink:0,
                animation:'shimmerSlide 1.5s linear infinite', backgroundImage:'linear-gradient(110deg,#e5e5ea 30%,#f2f2f7 50%,#e5e5ea 70%)', backgroundSize:'200% auto' }} />
              <div style={{ flex:1 }}>
                <div style={{ height:12,background:'#e5e5ea',borderRadius:6,width:'65%',marginBottom:6 }} />
                <div style={{ height:10,background:'#e5e5ea',borderRadius:6,width:'40%' }} />
              </div>
            </div>
          ))
        ) : tab==='orders' ? (
          orders.map(order => {
            const st = STATUS[order.status] || STATUS.PROCESSING
            return (
              <div key={order.orderId} style={{
                background:'#fff', borderRadius:16, padding:'12px 14px', marginBottom:8,
                display:'flex', alignItems:'center', gap:12,
              }}>
                {/* Brand logo */}
                <div style={{
                  width:42, height:42, borderRadius:12, flexShrink:0, overflow:'hidden',
                  background: '#f2f2f7', display:'flex', alignItems:'center', justifyContent:'center',
                }}>
                  <img
                    src={`https://logo.clearbit.com/${(order.brand||order.productName?.split(' ')[0]||'brand').toLowerCase()}.com`}
                    alt=""
                    style={{ width:30, height:30, objectFit:'contain' }}
                    onError={e => { e.currentTarget.style.display='none'; e.currentTarget.nextSibling.style.display='flex' }}
                  />
                  <span style={{ display:'none', width:42, height:42, alignItems:'center', justifyContent:'center', fontSize:18 }}>
                    🎁
                  </span>
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:13, fontWeight:700, color:'#06182D', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                    {order.productName}
                  </p>
                  <p style={{ fontSize:11, color:'#4C5A70', marginTop:2 }}>
                    {order.quantity}× ${order.denomination} · {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div style={{ flexShrink:0, textAlign:'right' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:4, background:st.bg, borderRadius:20, padding:'3px 8px', marginBottom:4 }}>
                    <div style={{ width:6, height:6, borderRadius:'50%', background:st.dot }} />
                    <span style={{ fontSize:10, fontWeight:700, color:st.color }}>{order.status}</span>
                  </div>
                  <p style={{ fontSize:12, fontWeight:800, color: mode==='loyalty'?'#ED7B30':'#0A51E8' }}>
                    {mode==='loyalty' ? `⭐${(order.totalAmount*100).toLocaleString()}` : `$${order.totalAmount}`}
                  </p>
                </div>
              </div>
            )
          })
        ) : (
          payments.map(tx => (
            <div key={tx.invoiceNumber} style={{
              background:'#fff', borderRadius:16, padding:'12px 14px', marginBottom:8,
              display:'flex', alignItems:'center', gap:12,
            }}>
              <div style={{
                width:42, height:42, borderRadius:'50%', flexShrink:0,
                background: tx.type==='CREDIT'?'rgba(78,174,138,.12)':'rgba(204,65,65,.12)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:18, fontWeight:700,
                color: tx.type==='CREDIT'?'#4EAE8A':'#CC4141',
              }}>{tx.type==='CREDIT'?'↓':'↑'}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <p style={{ fontSize:12, fontWeight:600, color:'#06182D', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{tx.description}</p>
                <p style={{ fontSize:11, color:'#4C5A70', marginTop:2, fontFamily:'monospace' }}>{tx.invoiceNumber}</p>
              </div>
              <div style={{ textAlign:'right', flexShrink:0 }}>
                <p style={{ fontSize:13, fontWeight:800, color:tx.type==='CREDIT'?'#4EAE8A':'#CC4141' }}>
                  {tx.type==='CREDIT'?'+':'−'}${tx.amount}
                </p>
                <p style={{ fontSize:10, color:'#4C5A70', marginTop:1 }}>bal ${tx.closingBalance}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
