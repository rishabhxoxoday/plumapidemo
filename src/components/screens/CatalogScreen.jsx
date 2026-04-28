import { useState, useEffect } from 'react'
import { useMockApi } from '../../hooks/useMockApi'
import { categories } from '../../mock/data/giftcards'
import GiftCardVisual from '../shared/GiftCardVisual'

const CAT_ICONS = { Shopping:'🛍️', Entertainment:'🎬', Gaming:'🎮', Travel:'✈️', 'Food & Drink':'☕', Fashion:'👗', Home:'🏠', Universal:'💳' }

export default function CatalogScreen({ onNavigate, mode, balance, points }) {
  const { call } = useMockApi()
  const [products, setProducts]       = useState([])
  const [loading, setLoading]         = useState(true)
  const [activeCategory, setActive]   = useState('All')
  const [search, setSearch]           = useState('')

  const fetchProducts = async (cat = activeCategory) => {
    setLoading(true)
    const filters = cat !== 'All'
      ? [{ filterGroupCode: 'CATEGORY', filterCode: cat.toLowerCase().replace(/ & /g,'_').replace(/ /g,'_') }]
      : []
    const res = await call('getVouchers', { categoryType: 'giftcard', limit: 20, page: 1, filters })
    setProducts(res.data.getVouchers.vouchers)
    setLoading(false)
  }

  useEffect(() => { fetchProducts() }, [])

  const handleCat = (cat) => { setActive(cat); fetchProducts(cat) }

  const filtered = search
    ? products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand?.toLowerCase().includes(search.toLowerCase()))
    : products

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f2f2f7' }}>
      {/* Header */}
      <div style={{ paddingTop: 52, background: '#fff', paddingBottom: 0, flexShrink: 0 }}>
        {/* Title row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 10px' }}>
          <div>
            <p style={{ fontSize: 11, color: '#8e8e93', fontWeight: 500 }}>
              {mode === 'loyalty' ? `${points?.toLocaleString() || '—'} pts` : `💰 $${balance?.toLocaleString('en-US',{minimumFractionDigits:2}) || '—'}`}
            </p>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1c1c1e', letterSpacing: -.5, marginTop: 1 }}>
              {mode === 'loyalty' ? 'Redeem Points' : 'Gift Cards'}
            </h1>
          </div>
          <button
            onClick={() => onNavigate('history')}
            style={{
              width: 36, height: 36, borderRadius: '50%',
              background: '#f2f2f7', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
            }}
          >📋</button>
        </div>

        {/* Search */}
        <div style={{ padding: '0 16px 10px', position: 'relative' }}>
          <span style={{ position: 'absolute', left: 28, top: '50%', transform: 'translateY(-50%)', fontSize: 14 }}>🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search brands…"
            style={{
              width: '100%', padding: '9px 12px 9px 34px',
              background: '#f2f2f7', borderRadius: 12,
              border: 'none', fontSize: 13, color: '#1c1c1e',
              outline: 'none',
            }}
          />
        </div>

        {/* Category chips */}
        <div style={{ display: 'flex', gap: 7, overflowX: 'auto', padding: '2px 16px 12px', scrollbarWidth: 'none' }}>
          {['All', ...categories.filter(c=>c!=='All')].map(cat => (
            <button
              key={cat}
              onClick={() => handleCat(cat)}
              style={{
                flexShrink: 0,
                padding: '6px 13px',
                borderRadius: 20,
                fontSize: 12, fontWeight: 600,
                border: 'none', cursor: 'pointer',
                background: activeCategory === cat ? '#0A51E8' : '#f2f2f7',
                color: activeCategory === cat ? '#fff' : '#3c3c43',
                transition: 'all .15s',
              }}
            >
              {cat !== 'All' ? `${CAT_ICONS[cat] || ''} ` : ''}{cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '12px 12px 20px', minHeight: 0 }}>
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[...Array(6)].map((_,i) => (
              <div key={i} style={{ background:'#fff', borderRadius:16, overflow:'hidden' }}>
                <div style={{ height:80, background:'#e5e5ea', animation:'shimmerSlide 1.5s linear infinite', backgroundSize:'200% auto',
                  backgroundImage:'linear-gradient(110deg,#e5e5ea 30%,#f2f2f7 50%,#e5e5ea 70%)' }} />
                <div style={{ padding: '8px 10px' }}>
                  <div style={{ height:11, background:'#e5e5ea', borderRadius:6, width:'70%', marginBottom:5 }} />
                  <div style={{ height:9, background:'#e5e5ea', borderRadius:6, width:'45%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            {filtered.map(product => {
              const minD = Math.min(...product.exchangeRates.map(r=>r.denomination))
              const maxD = Math.max(...product.exchangeRates.map(r=>r.denomination))
              const minPts = minD * (product.pointsPerDollar || 100)
              const canAfford = mode !== 'loyalty' || !points || points >= minPts
              return (
                <button
                  key={product.productId}
                  onClick={() => onNavigate('product', { product })}
                  style={{
                    background:'#fff', borderRadius:16, overflow:'hidden',
                    border:'none', cursor:'pointer', textAlign:'left',
                    boxShadow:'0 1px 6px rgba(0,0,0,.07)',
                    opacity: canAfford ? 1 : .5,
                    transition: 'transform .15s, box-shadow .15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform='scale(1.02)'; e.currentTarget.style.boxShadow='0 4px 16px rgba(0,0,0,.12)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.boxShadow='0 1px 6px rgba(0,0,0,.07)' }}
                >
                  <GiftCardVisual product={product} style={{ borderRadius:0 }} />
                  <div style={{ padding:'8px 10px 10px' }}>
                    <p style={{ fontSize:12, fontWeight:700, color:'#1c1c1e', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                      {product.name}
                    </p>
                    {mode === 'loyalty' ? (
                      <p style={{ fontSize:11, fontWeight:700, color:'#0A51E8', marginTop:2 }}>{minPts.toLocaleString()}+ pts</p>
                    ) : (
                      <p style={{ fontSize:11, color:'#8e8e93', marginTop:2 }}>${minD}{minD!==maxD?` – $${maxD}`:''}</p>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
