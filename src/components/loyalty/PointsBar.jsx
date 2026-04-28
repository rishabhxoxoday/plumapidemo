import { useState, useEffect } from 'react'
import { useMockApi } from '../../hooks/useMockApi'

export default function PointsBar({ points, onPointsLoaded }) {
  const { call } = useMockApi()
  const [loading, setLoading] = useState(false)

  const fetchBalance = async () => {
    setLoading(true)
    try {
      const res = await call('getBalance', {})
      onPointsLoaded(res.data.getBalance.points)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchBalance() }, [])

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-[#6C3AC7]/5 to-[#F97316]/5 border-b border-purple-100">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-[#F97316]/10 flex items-center justify-center">
          <span className="text-sm">⭐</span>
        </div>
        <div>
          <p className="text-xs text-gray-400">Your Points Balance</p>
          {loading ? (
            <div className="h-4 w-28 bg-gray-100 rounded animate-pulse" />
          ) : points !== null ? (
            <p className="text-sm font-semibold text-[#1E1B4B]">
              {points?.toLocaleString()} pts
              <span className="text-xs text-gray-400 font-normal ml-1">≈ ${(points / 100).toLocaleString()}</span>
            </p>
          ) : (
            <p className="text-sm text-gray-400">—</p>
          )}
        </div>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <span className="text-xs text-gray-400 hidden sm:block">100 pts = $1</span>
        <button
          onClick={fetchBalance}
          disabled={loading}
          className="text-xs text-[#6C3AC7] hover:text-[#4C1D95] disabled:opacity-40 flex items-center gap-1 transition-colors"
        >
          <svg className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>
    </div>
  )
}
