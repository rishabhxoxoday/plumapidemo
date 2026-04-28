import { useState, useEffect } from 'react'
import { useMockApi } from '../../hooks/useMockApi'
import ProductCard from './ProductCard'
import ProductDetail from './ProductDetail'
import OrderForm from './OrderForm'
import OrderSuccess from './OrderSuccess'

export default function CatalogView({ activeCategory, sort }) {
  const { call } = useMockApi()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [orderTarget, setOrderTarget] = useState(null) // { product, denomination }
  const [completedOrder, setCompletedOrder] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const filters = activeCategory && activeCategory !== 'All'
        ? [{ filterGroupCode: 'CATEGORY', filterCode: activeCategory.toLowerCase().replace(' & ', '_').replace(' ', '_') }]
        : []

      const res = await call('getVouchers', {
        categoryType: 'giftcard',
        limit: 20,
        page: 1,
        filters,
        sort: sort || undefined,
      })
      setProducts(res.data.getVouchers.vouchers)
      setLoading(false)
    }
    load()
  }, [activeCategory, sort])

  const handleOrder = (product, denomination) => {
    setSelected(null)
    setOrderTarget({ product, denomination })
  }

  const handleOrderSuccess = (order) => {
    setOrderTarget(null)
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
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 text-center">
          <div className="text-4xl mb-2">🎁</div>
          <p className="text-sm text-gray-500">No gift cards found</p>
          <p className="text-xs text-gray-400 mt-1">Try a different category filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {products.map(product => (
            <ProductCard
              key={product.productId}
              product={product}
              onClick={setSelected}
            />
          ))}
        </div>
      )}

      {selected && (
        <ProductDetail
          product={selected}
          onClose={() => setSelected(null)}
          onOrder={handleOrder}
        />
      )}

      {orderTarget && (
        <OrderForm
          product={orderTarget.product}
          denomination={orderTarget.denomination}
          onClose={() => setOrderTarget(null)}
          onSuccess={handleOrderSuccess}
        />
      )}

      {completedOrder && (
        <OrderSuccess
          order={completedOrder}
          onClose={() => setCompletedOrder(null)}
        />
      )}
    </div>
  )
}
