export default function RedemptionSuccess({ order, pointsSpent, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-br from-[#F97316] to-[#6C3AC7] p-6 text-white text-center rounded-t-2xl">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl mx-auto mb-3">🎉</div>
          <h2 className="text-xl font-bold">Points Redeemed!</h2>
          <p className="text-orange-100 text-sm mt-1">
            ⭐ {pointsSpent?.toLocaleString()} pts used · Voucher sent to {order.email}
          </p>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-orange-50 rounded-lg p-3">
              <p className="text-xs text-orange-400">Points Spent</p>
              <p className="font-bold text-[#F97316]">⭐ {pointsSpent?.toLocaleString()}</p>
            </div>
            <div className="bg-[#F5F3FF] rounded-lg p-3">
              <p className="text-xs text-gray-400">Gift Card Value</p>
              <p className="font-bold text-[#6C3AC7]">${order.totalAmount}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Voucher Code{order.vouchers?.length > 1 ? 's' : ''}
            </p>
            <div className="space-y-2">
              {order.vouchers?.map((v, i) => (
                <div key={i} className="bg-gradient-to-r from-[#F97316]/10 to-[#6C3AC7]/10 border border-orange-100 rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-sm font-bold text-[#6C3AC7] tracking-wider">{v.voucherCode}</p>
                      {v.pin && <p className="text-xs text-gray-500 mt-0.5">PIN: <span className="font-mono font-bold">{v.pin}</span></p>}
                    </div>
                    <button onClick={() => navigator.clipboard.writeText(v.voucherCode)}
                      className="text-xs text-[#F97316] hover:underline">Copy</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center text-xs text-gray-400 bg-gray-50 rounded-lg p-3">
            <p>Order ID: <span className="font-mono text-gray-600">{order.orderId}</span></p>
          </div>

          <button onClick={onClose}
            className="w-full py-3 bg-[#F97316] text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors">
            Continue Redeeming
          </button>
        </div>
      </div>
    </div>
  )
}
