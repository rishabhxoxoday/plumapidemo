import { useState, useEffect } from 'react'
import { useMockApi } from '../../hooks/useMockApi'
import LoyaltyProductCard from './LoyaltyProductCard'
import RedemptionForm from './RedemptionForm'
import RedemptionSuccess from './RedemptionSuccess'

export default function LoyaltyCatalog({ activeCategory, sort, userPoints }) {
  const { call } = useMockApi()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [completedOrder, setCompletedOrder] = useState(null)
  const [pointsSpent, setPointsSpent] = useState(0)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const filters = activeCategory && activeCategory !== 'All'
        ? [{ filterGroupCode: 'CATEGORY', filterCode: activeCategory.toLowerCase().replace(' & ', '_').replace(' ', '_') }]
        : []
      const res = await call('getVouchers', { categoryType: 'giftcard', limit: 20, page: 1, filters, sort: sort || undefined })
      setProducts(res.data.getVouchers.vouchers)
      setLoading(false)
    }
    load()
  }, [activeCategory, sort])

  const handleSuccess = (order, pts) => {
    setSelected(null)
    setPointsSpent(pts)
    setCompletedOrder(order)
  }

  return (
    <div className="flex-1 overflow-y-auto p-4">
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl h-40 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {products.map(product => (
            <LoyaltyProductCard
              key={product.productId}
              product={product}
              userPoints={userPoints}
              onClick={setSelected}
            />
          ))}
        </div>
      )}

      {selected && (
        <RedemptionForm
          product={selected}
          userPoints={userPoints}
          onClose={() => setSelected(null)}
          onSuccess={handleSuccess}
        />
      )}

      {completedOrder && (
        <RedemptionSuccess
          order={completedOrder}
          pointsSpent={pointsSpent}
          onClose={() => setCompletedOrder(null)}
        />
      )}
    </div>
  )
}
