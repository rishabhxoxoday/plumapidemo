import { useState, useEffect } from 'react'
import { useMockApi } from '../../hooks/useMockApi'

const STATUS_STYLE = {
  DELIVERED: 'bg-green-100 text-green-700',
  PROCESSING: 'bg-yellow-100 text-yellow-700',
  FAILED: 'bg-red-100 text-red-700',
}

export default function OrderHistory() {
  const { call } = useMockApi()
  const [orders, setOrders] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('orders')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const [ordRes, payRes] = await Promise.all([
        call('getOrderHistory', { page: 1, limit: 10 }),
        call('paymentHistory', { page: 1, limit: 10 }),
      ])
      setOrders(ordRes.data.getOrderHistory.orders)
      setPayments(payRes.data.paymentHistory.transactions)
      setLoading(false)
    }
    load()
  }, [])

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Tabs */}
      <div className="flex border-b border-gray-100 bg-white sticky top-0 z-10">
        {[
          { key: 'orders', label: '📦 Orders' },
          { key: 'payments', label: '💳 Payments' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              tab === t.key
                ? 'border-b-2 border-[#6C3AC7] text-[#6C3AC7]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="p-6 space-y-3">
          {[1,2,3].map(i => (
            <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : tab === 'orders' ? (
        <div className="p-4 space-y-3">
          {orders.map(order => (
            <div key={order.orderId} className="bg-white border border-gray-100 rounded-xl p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{order.productName}</p>
                  <p className="text-xs text-gray-400 font-mono mt-0.5">{order.orderId}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {order.quantity} × ${order.denomination} · to {order.email}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_STYLE[order.status] || 'bg-gray-100 text-gray-600'}`}>
                    {order.status}
                  </span>
                  <p className="text-sm font-bold text-[#6C3AC7] mt-1">${order.totalAmount}</p>
                  <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-4 space-y-3">
          {payments.map(tx => (
            <div key={tx.invoiceNumber} className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-lg ${tx.type === 'CREDIT' ? 'bg-green-100' : 'bg-red-50'}`}>
                {tx.type === 'CREDIT' ? '↓' : '↑'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700 truncate">{tx.description}</p>
                <p className="text-xs text-gray-400 font-mono">{tx.invoiceNumber}</p>
              </div>
              <div className="text-right shrink-0">
                <p className={`text-sm font-bold ${tx.type === 'CREDIT' ? 'text-green-600' : 'text-red-500'}`}>
                  {tx.type === 'CREDIT' ? '+' : '-'}${tx.amount}
                </p>
                <p className="text-xs text-gray-400">Bal: ${tx.closingBalance}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
