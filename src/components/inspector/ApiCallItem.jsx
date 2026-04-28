import { useState } from 'react'
import JsonViewer from './JsonViewer'

const STATUS_COLORS = {
  200: 'bg-green-100 text-green-700',
  400: 'bg-red-100 text-red-700',
  402: 'bg-yellow-100 text-yellow-700',
  404: 'bg-red-100 text-red-700',
  502: 'bg-red-100 text-red-700',
}

const QUERY_LABELS = {
  validateToken: { label: 'Validate Token', color: 'bg-blue-100 text-blue-700' },
  refreshToken: { label: 'Refresh Token', color: 'bg-blue-100 text-blue-700' },
  getFilters: { label: 'Get Filters', color: 'bg-purple-100 text-purple-700' },
  getVouchers: { label: 'Get Vouchers', color: 'bg-purple-100 text-purple-700' },
  getBalance: { label: 'Get Balance', color: 'bg-indigo-100 text-indigo-700' },
  placeOrder: { label: 'Place Order', color: 'bg-orange-100 text-orange-700' },
  getOrderDetails: { label: 'Get Order Details', color: 'bg-orange-100 text-orange-700' },
  getOrderHistory: { label: 'Get Order History', color: 'bg-orange-100 text-orange-700' },
  paymentHistory: { label: 'Payment History', color: 'bg-gray-100 text-gray-700' },
}

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

export default function ApiCallItem({ call }) {
  const [expanded, setExpanded] = useState(false)
  const [tab, setTab] = useState('request')

  const meta = QUERY_LABELS[call.queryName] || { label: call.queryName, color: 'bg-gray-100 text-gray-700' }

  return (
    <div
      className={`border rounded-lg overflow-hidden transition-all duration-300 ${
        call.active
          ? 'border-[#6C3AC7] api-active shadow-md shadow-purple-100'
          : 'border-gray-200 bg-white'
      }`}
    >
      {/* Header row */}
      <button
        onClick={() => !call.active && setExpanded(e => !e)}
        className="w-full flex items-center gap-2 p-3 hover:bg-gray-50 transition-colors text-left"
        disabled={call.active}
      >
        {/* Method badge */}
        <span className="shrink-0 text-xs font-bold px-2 py-0.5 bg-[#6C3AC7] text-white rounded">
          POST
        </span>

        {/* Endpoint */}
        <span className="text-xs text-gray-400 font-mono shrink-0 hidden sm:block">/v1/oauth/api</span>

        {/* Query label */}
        <span className={`text-xs font-medium px-2 py-0.5 rounded shrink-0 ${meta.color}`}>
          {meta.label}
        </span>

        <div className="flex-1" />

        {/* Status or spinner */}
        {call.active ? (
          <span className="text-xs text-[#6C3AC7] flex items-center gap-1">
            <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <span className="hidden sm:inline">Calling...</span>
          </span>
        ) : (
          <>
            <span className={`text-xs font-medium px-2 py-0.5 rounded ${STATUS_COLORS[call.status] || 'bg-gray-100 text-gray-600'}`}>
              {call.status}
            </span>
            <span className="text-xs text-gray-400 hidden sm:block">{call.duration}</span>
            <span className="text-xs text-gray-400">{formatTime(call.timestamp)}</span>
            <span className={`text-gray-400 transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}>›</span>
          </>
        )}
      </button>

      {/* Expanded detail */}
      {expanded && !call.active && (
        <div className="border-t border-gray-100 bg-gray-50">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            {['request', 'response'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 text-xs font-medium capitalize transition-colors ${
                  tab === t
                    ? 'border-b-2 border-[#6C3AC7] text-[#6C3AC7]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="p-3">
            <JsonViewer data={tab === 'request' ? call.request : call.response} />
          </div>
        </div>
      )}
    </div>
  )
}
