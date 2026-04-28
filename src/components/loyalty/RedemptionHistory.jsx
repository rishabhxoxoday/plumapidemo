import { useState, useEffect } from 'react'
import { useMockApi } from '../../hooks/useMockApi'

const STATUS_STYLE = {
  DELIVERED: 'bg-green-100 text-green-700',
  PROCESSING: 'bg-yellow-100 text-yellow-700',
  FAILED: 'bg-red-100 text-red-700',
}

export default function RedemptionHistory() {
  const { call } = useMockApi()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    call('getOrderHistory', { page: 1, limit: 10 }).then(res => {
      setOrders(res.data.getOrderHistory.orders)
      setLoading(false)
    })
  }, [])

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-gray-700">Redemption History</h3>
        <span className="text-xs text-gray-400">{orders.length} redemptions</span>
      </div>

      {loading ? (
        [1,2,3].map(i => <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />)
      ) : orders.map(order => (
        <div key={order.orderId} className="bg-white border border-gray-100 rounded-xl p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">{order.productName}</p>
              <p className="text-xs text-gray-400 font-mono mt-0.5">{order.orderId}</p>
              <p className="text-xs text-gray-500 mt-1">to {order.email}</p>
            </div>
            <div className="shrink-0 text-right">
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_STYLE[order.status] || 'bg-gray-100 text-gray-600'}`}>
                {order.status}
              </span>
              <p className="text-sm font-bold text-[#F97316] mt-1">
                ⭐ {(order.totalAmount * 100).toLocaleString()} pts
              </p>
              <p className="text-xs text-gray-400">${order.totalAmount} value</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
