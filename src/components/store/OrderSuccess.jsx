export default function OrderSuccess({ order, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto">
        {/* Success header */}
        <div className="bg-gradient-to-br from-[#6C3AC7] to-[#8B5CF6] p-6 text-white text-center rounded-t-2xl sm:rounded-t-2xl">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl mx-auto mb-3">✓</div>
          <h2 className="text-xl font-bold">Order Placed!</h2>
          <p className="text-purple-200 text-sm mt-1">Vouchers delivered to {order.email}</p>
        </div>

        <div className="p-5 space-y-4">
          {/* Order meta */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-400">Order ID</p>
              <p className="font-medium text-gray-800 truncate">{order.orderId}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-400">Total</p>
              <p className="font-bold text-[#6C3AC7]">${order.totalAmount} {order.currency}</p>
            </div>
          </div>

          {/* Vouchers */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Voucher Code{order.vouchers?.length > 1 ? 's' : ''}
            </p>
            <div className="space-y-2">
              {order.vouchers?.map((v, i) => (
                <div key={i} className="bg-[#F5F3FF] border border-purple-100 rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-sm font-bold text-[#6C3AC7] tracking-wider">{v.voucherCode}</p>
                      {v.pin && <p className="text-xs text-gray-500 mt-0.5">PIN: <span className="font-mono font-bold">{v.pin}</span></p>}
                    </div>
                    <button
                      onClick={() => navigator.clipboard.writeText(v.voucherCode)}
                      className="text-xs text-[#6C3AC7] hover:underline"
                    >
                      Copy
                    </button>
                  </div>
                  {v.validity && v.validity !== 'No expiry' && (
                    <p className="text-xs text-gray-400 mt-1">Valid until: {v.validity}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-[#6C3AC7] text-white font-semibold rounded-xl hover:bg-[#4C1D95] transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  )
}
