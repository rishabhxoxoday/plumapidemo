import { useState } from 'react'
import { useMockApi } from '../../hooks/useMockApi'

export default function RedemptionForm({ product, userPoints, onClose, onSuccess }) {
  const { call } = useMockApi()
  const ptsPerDollar = product.pointsPerDollar || 100
  const denomOptions = product.exchangeRates.map(r => ({
    denomination: r.denomination,
    points: r.denomination * ptsPerDollar,
  }))

  const [selectedDenom, setSelectedDenom] = useState(denomOptions[0])
  const [form, setForm] = useState({ email: 'demo@example.com', quantity: 1 })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const totalPts = selectedDenom.points * form.quantity
  const canAfford = userPoints >= totalPts

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!canAfford) return
    setLoading(true)
    setError(null)
    try {
      const res = await call('placeOrder', {
        productId: product.productId,
        denomination: String(selectedDenom.denomination),
        quantity: String(form.quantity),
        poNumber: `PO-LYL-${Date.now()}`,
        email: form.email,
        contact: '',
        tag: 'loyalty_redemption',
        notifyReceiverEmail: 1,
      })
      const orderId = res.data.placeOrder.orderId
      const details = await call('getOrderDetails', { orderId })
      onSuccess(details.data.getOrderDetails, totalPts)
    } catch {
      setError('Redemption failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md">
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="font-bold text-gray-900">Redeem Points</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>

        {/* Points summary */}
        <div className="mx-5 mt-4 p-3 bg-gradient-to-r from-[#F97316]/10 to-[#6C3AC7]/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: product.bannerColor }}>
                <img src={product.imageUrl} alt="" className="h-6 w-6 object-contain" onError={e => e.target.style.display = 'none'} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{product.name}</p>
                <p className="text-xs text-gray-500">Your balance: ⭐ {userPoints?.toLocaleString()} pts</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-[#F97316]">⭐ {totalPts.toLocaleString()}</p>
              <p className="text-xs text-gray-400">= ${selectedDenom.denomination * form.quantity}</p>
            </div>
          </div>
          {!canAfford && (
            <p className="text-xs text-red-500 mt-2 text-center">
              Insufficient points. Need {(totalPts - userPoints).toLocaleString()} more.
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Denomination selector */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-2">Select Value</label>
            <div className="flex flex-wrap gap-2">
              {denomOptions.map(d => (
                <button
                  key={d.denomination}
                  type="button"
                  onClick={() => setSelectedDenom(d)}
                  disabled={userPoints < d.points * form.quantity}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                    selectedDenom.denomination === d.denomination
                      ? 'bg-[#F97316] text-white border-[#F97316]'
                      : userPoints >= d.points * form.quantity
                        ? 'bg-white text-gray-700 border-gray-200 hover:border-[#F97316]'
                        : 'bg-gray-50 text-gray-400 border-gray-100 cursor-not-allowed'
                  }`}
                >
                  <span className="block">⭐ {d.points.toLocaleString()}</span>
                  <span className="block text-xs opacity-70">${d.denomination}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Recipient Email *</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Quantity</label>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setForm(f => ({ ...f, quantity: Math.max(1, f.quantity - 1) }))}
                className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-lg font-medium hover:border-[#F97316] hover:text-[#F97316] transition-colors">−</button>
              <span className="text-sm font-semibold w-6 text-center">{form.quantity}</span>
              <button type="button"
                onClick={() => setForm(f => ({ ...f, quantity: Math.min(5, f.quantity + 1) }))}
                disabled={userPoints < selectedDenom.points * (form.quantity + 1)}
                className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-lg font-medium hover:border-[#F97316] hover:text-[#F97316] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">+</button>
            </div>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading || !canAfford}
            className="w-full py-3 bg-[#F97316] text-white font-semibold rounded-xl hover:bg-orange-600 disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Redeeming...
              </>
            ) : (
              `Redeem ⭐ ${totalPts.toLocaleString()} pts`
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
