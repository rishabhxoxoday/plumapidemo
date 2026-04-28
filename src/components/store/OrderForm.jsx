import { useState } from 'react'
import { useMockApi } from '../../hooks/useMockApi'

export default function OrderForm({ product, denomination, onClose, onSuccess }) {
  const { call } = useMockApi()
  const [form, setForm] = useState({ email: 'demo@example.com', quantity: 1, notify: true })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await call('placeOrder', {
        productId: product.productId,
        denomination: String(denomination),
        quantity: String(form.quantity),
        poNumber: `PO-${Date.now()}`,
        email: form.email,
        contact: '',
        tag: 'b2c_demo',
        notifyReceiverEmail: form.notify ? 1 : 0,
      })
      const orderId = res.data.placeOrder.orderId
      const details = await call('getOrderDetails', { orderId })
      onSuccess(details.data.getOrderDetails)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md">
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="font-bold text-gray-900">Place Order</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>

        {/* Order summary */}
        <div className="mx-5 mt-4 p-3 bg-[#F5F3FF] rounded-xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: product.bannerColor }}>
            <img src={product.imageUrl} alt="" className="h-6 w-6 object-contain" onError={e => e.target.style.display = 'none'} />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">{product.name}</p>
            <p className="text-xs text-gray-500">${denomination} {product.exchangeRates[0]?.currency}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-sm font-bold text-[#6C3AC7]">${denomination * form.quantity}</p>
            <p className="text-xs text-gray-400">total</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Recipient Email *</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#6C3AC7] focus:ring-1 focus:ring-[#6C3AC7]"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Quantity</label>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setForm(f => ({ ...f, quantity: Math.max(1, f.quantity - 1) }))}
                className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-lg font-medium hover:border-[#6C3AC7] hover:text-[#6C3AC7] transition-colors">−</button>
              <span className="text-sm font-semibold w-6 text-center">{form.quantity}</span>
              <button type="button" onClick={() => setForm(f => ({ ...f, quantity: Math.min(10, f.quantity + 1) }))}
                className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-lg font-medium hover:border-[#6C3AC7] hover:text-[#6C3AC7] transition-colors">+</button>
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.notify} onChange={e => setForm(f => ({ ...f, notify: e.target.checked }))}
              className="accent-[#6C3AC7] w-4 h-4" />
            <span className="text-xs text-gray-600">Send voucher to recipient email</span>
          </label>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#6C3AC7] text-white font-semibold rounded-xl hover:bg-[#4C1D95] disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Placing Order...
              </>
            ) : (
              `Confirm Order · $${denomination * form.quantity}`
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
