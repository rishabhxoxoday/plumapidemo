import { useState, useEffect } from 'react'
import { useMockApi } from '../../hooks/useMockApi'

export default function BalanceBar() {
  const { call } = useMockApi()
  const [balance, setBalance] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchBalance = async () => {
    setLoading(true)
    try {
      const res = await call('getBalance', {})
      setBalance(res.data.getBalance)
    } finally {
      setLoading(false)
    }
  }

  // Balance loaded on demand only — not auto-fetched on mount

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-white border-b border-gray-100">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-[#F5F3FF] flex items-center justify-center">
          <span className="text-sm">💰</span>
        </div>
        <div>
          <p className="text-xs text-gray-400">Account Balance</p>
          {loading ? (
            <div className="h-4 w-20 bg-gray-100 rounded animate-pulse" />
          ) : balance ? (
            <p className="text-sm font-semibold text-[#06182D]">
              ${balance.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })} {balance.currency}
            </p>
          ) : (
            <p className="text-sm text-gray-400">—</p>
          )}
        </div>
      </div>
      <button
        onClick={fetchBalance}
        disabled={loading}
        className="ml-auto text-xs text-[#0A51E8] hover:text-[#0840C0] disabled:opacity-40 flex items-center gap-1 transition-colors"
      >
        <svg className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Refresh
      </button>
    </div>
  )
}
