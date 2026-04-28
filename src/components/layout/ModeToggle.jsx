export default function ModeToggle({ mode, onModeChange }) {
  return (
    <div className="flex items-center gap-2 bg-white rounded-full p-1 shadow-sm border border-purple-100">
      <button
        onClick={() => onModeChange('b2c')}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
          mode === 'b2c'
            ? 'bg-[#6C3AC7] text-white shadow-md'
            : 'text-gray-500 hover:text-[#6C3AC7]'
        }`}
      >
        <span>🛒</span>
        <span className="hidden sm:inline">B2C Store</span>
        <span className="sm:hidden">B2C</span>
      </button>
      <button
        onClick={() => onModeChange('loyalty')}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
          mode === 'loyalty'
            ? 'bg-[#6C3AC7] text-white shadow-md'
            : 'text-gray-500 hover:text-[#6C3AC7]'
        }`}
      >
        <span>🎁</span>
        <span className="hidden sm:inline">Loyalty Redemption</span>
        <span className="sm:hidden">Loyalty</span>
      </button>
    </div>
  )
}
