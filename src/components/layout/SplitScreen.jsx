import { useState } from 'react'
import ApiInspector from '../inspector/ApiInspector'
import { useApiLog } from '../../context/ApiLogContext'

export default function SplitScreen({ children }) {
  const [mobileTab, setMobileTab] = useState('demo')
  const { calls } = useApiLog()
  const activeCount = calls.filter(c => c.active).length
  const totalCount = calls.length

  return (
    <>
      {/* Desktop: split layout */}
      <div className="hidden md:flex h-screen overflow-hidden">
        {/* Left panel - storefront */}
        <div className="w-[57%] flex flex-col border-r border-gray-200 overflow-hidden">
          {children}
        </div>
        {/* Right panel - API inspector */}
        <div className="w-[43%] flex flex-col overflow-hidden">
          <ApiInspector />
        </div>
      </div>

      {/* Mobile: tabbed layout */}
      <div className="flex md:hidden flex-col h-screen overflow-hidden">
        <div className="flex-1 overflow-hidden">
          {mobileTab === 'demo' ? (
            <div className="h-full flex flex-col overflow-hidden">{children}</div>
          ) : (
            <div className="h-full flex flex-col overflow-hidden"><ApiInspector /></div>
          )}
        </div>

        {/* Bottom tab bar */}
        <div className="flex border-t border-gray-200 bg-white shrink-0">
          <button
            onClick={() => setMobileTab('demo')}
            className={`flex-1 py-3 text-xs font-medium flex flex-col items-center gap-0.5 transition-colors ${
              mobileTab === 'demo' ? 'text-[#6C3AC7]' : 'text-gray-400'
            }`}
          >
            <span className="text-lg">🛍️</span>
            Demo
          </button>
          <button
            onClick={() => setMobileTab('api')}
            className={`flex-1 py-3 text-xs font-medium flex flex-col items-center gap-0.5 transition-colors relative ${
              mobileTab === 'api' ? 'text-[#6C3AC7]' : 'text-gray-400'
            }`}
          >
            <span className="text-lg">⚡</span>
            API Calls
            {(activeCount > 0 || totalCount > 0) && (
              <span className={`absolute top-2 right-8 text-xs px-1.5 py-0.5 rounded-full text-white ${
                activeCount > 0 ? 'bg-[#F97316] animate-pulse' : 'bg-[#6C3AC7]'
              }`}>
                {activeCount > 0 ? activeCount : totalCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </>
  )
}
