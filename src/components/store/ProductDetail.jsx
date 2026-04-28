import { useState } from 'react'
import GiftCardVisual from '../shared/GiftCardVisual'

export default function ProductDetail({ product, onClose, onOrder }) {
  const [selectedDenom, setSelectedDenom] = useState(product.exchangeRates[0]?.denomination)

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto">
        {/* Banner */}
        <div className="relative p-4 pb-2" style={{ backgroundColor: '#F5F3FF' }}>
          <GiftCardVisual product={product} denomination={product.exchangeRates[0]?.denomination} style={{ maxWidth: 340, margin: '0 auto' }} />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/20 text-gray-700 flex items-center justify-center hover:bg-black/40 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">{product.name}</h2>
            <p className="text-sm text-gray-500">{product.categories?.[0]} · {product.country}</p>
          </div>

          {/* Denomination picker */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Select Denomination</p>
            <div className="flex flex-wrap gap-2">
              {product.exchangeRates.map(r => (
                <button
                  key={r.denomination}
                  onClick={() => setSelectedDenom(r.denomination)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                    selectedDenom === r.denomination
                      ? 'bg-[#6C3AC7] text-white border-[#6C3AC7]'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-[#6C3AC7]'
                  }`}
                >
                  ${r.denomination}
                </button>
              ))}
            </div>
          </div>

          {/* Terms */}
          <div className="bg-[#F5F3FF] rounded-lg p-3">
            <p className="text-xs font-semibold text-gray-500 mb-1">Terms & Conditions</p>
            <p className="text-xs text-gray-600 leading-relaxed">{product.terms}</p>
            {product.expiryMonths > 0 && (
              <p className="text-xs text-gray-500 mt-1">Valid for {product.expiryMonths} months from purchase.</p>
            )}
          </div>

          {/* CTA */}
          <button
            onClick={() => onOrder(product, selectedDenom)}
            className="w-full py-3 bg-[#6C3AC7] text-white font-semibold rounded-xl hover:bg-[#4C1D95] transition-colors"
          >
            Buy for ${selectedDenom}
          </button>
        </div>
      </div>
    </div>
  )
}
