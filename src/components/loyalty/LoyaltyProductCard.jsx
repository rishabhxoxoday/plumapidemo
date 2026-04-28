import GiftCardVisual from '../shared/GiftCardVisual'

export default function LoyaltyProductCard({ product, userPoints, onClick }) {
  const minPts = Math.min(...product.exchangeRates.map(r => r.denomination * (product.pointsPerDollar || 100)))
  const maxPts = Math.max(...product.exchangeRates.map(r => r.denomination * (product.pointsPerDollar || 100)))
  const canAfford = userPoints >= minPts

  return (
    <button
      onClick={() => onClick(product)}
      className={`group bg-white rounded-xl border overflow-hidden transition-all duration-200 text-left w-full ${
        canAfford
          ? 'border-gray-100 hover:shadow-lg hover:border-[#F97316]'
          : 'border-gray-100 opacity-60'
      }`}
    >
      {/* Brand card image */}
      <div className="relative p-2 pb-0">
        <GiftCardVisual product={product} style={{ borderRadius: 10 }} />
        {product.popular && (
          <span className="absolute top-3 right-3 text-xs bg-[#F97316] text-white px-2 py-0.5 rounded-full font-medium z-10">
            Popular
          </span>
        )}
        {!canAfford && (
          <div className="absolute inset-0 bg-gray-900/40 flex items-center justify-center rounded-lg m-2">
            <span className="text-xs bg-white/90 text-gray-600 px-2 py-0.5 rounded-full">Not enough points</span>
          </div>
        )}
      </div>

      {/* Card info */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-800 truncate group-hover:text-[#F97316] transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">{product.categories?.[0] || ''}</p>
        <div className="mt-2">
          <p className="text-xs font-bold text-[#F97316]">
            ⭐ {minPts.toLocaleString()}{minPts !== maxPts ? ` – ${maxPts.toLocaleString()}` : ''} pts
          </p>
          <p className="text-xs text-gray-400">(${Math.min(...product.exchangeRates.map(r => r.denomination))} – ${Math.max(...product.exchangeRates.map(r => r.denomination))})</p>
        </div>
      </div>
    </button>
  )
}
