import GiftCardVisual from '../shared/GiftCardVisual'

export default function ProductCard({ product, onClick }) {
  const minDenom = Math.min(...product.exchangeRates.map(r => r.denomination))
  const maxDenom = Math.max(...product.exchangeRates.map(r => r.denomination))

  return (
    <button
      onClick={() => onClick(product)}
      className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-[#6C3AC7] transition-all duration-200 text-left w-full"
    >
      {/* Brand card image */}
      <div className="relative p-2 pb-0">
        <GiftCardVisual product={product} style={{ borderRadius: 10 }} />
        {product.popular && (
          <span className="absolute top-3 right-3 text-xs bg-[#F97316] text-white px-2 py-0.5 rounded-full font-medium z-10">
            Popular
          </span>
        )}
      </div>

      {/* Card info */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-800 truncate group-hover:text-[#6C3AC7] transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">{product.categories?.[0] || ''} · {product.country}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-600">
            ${minDenom}{minDenom !== maxDenom ? ` – $${maxDenom}` : ''}
          </span>
          <span className="text-xs text-[#6C3AC7] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            View →
          </span>
        </div>
      </div>
    </button>
  )
}
