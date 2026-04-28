import { useState, useEffect } from 'react'
import { useMockApi } from '../../hooks/useMockApi'
import { categories } from '../../mock/data/giftcards'

export default function FilterBar({ activeCategory, onCategoryChange, onSortChange, sort }) {
  const { call } = useMockApi()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (loaded) return
    call('getFilters', { categoryType: 'giftcard' }).then(() => setLoaded(true))
  }, [])

  return (
    <div className="bg-white border-b border-gray-100 px-4 py-3 space-y-3">
      {/* Category chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-150 ${
              activeCategory === cat
                ? 'bg-[#6C3AC7] text-white border-[#6C3AC7]'
                : 'bg-white text-gray-600 border-gray-200 hover:border-[#6C3AC7] hover:text-[#6C3AC7]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400">Sort:</span>
        {[
          { value: '', label: 'Default' },
          { value: 'popular', label: '⭐ Popular' },
          { value: 'price_asc', label: 'Price ↑' },
          { value: 'price_desc', label: 'Price ↓' },
        ].map(s => (
          <button
            key={s.value}
            onClick={() => onSortChange(s.value)}
            className={`text-xs px-2 py-1 rounded transition-colors ${
              sort === s.value
                ? 'bg-[#F5F3FF] text-[#6C3AC7] font-medium'
                : 'text-gray-500 hover:text-[#6C3AC7]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
