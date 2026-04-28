import { useState } from 'react'

function renderJson(obj, depth = 0) {
  if (obj === null) return <span className="json-null">null</span>
  if (typeof obj === 'boolean') return <span className="json-boolean">{String(obj)}</span>
  if (typeof obj === 'number') return <span className="json-number">{obj}</span>
  if (typeof obj === 'string') {
    const display = obj.length > 80 ? obj.slice(0, 80) + '…' : obj
    return <span className="json-string">"{display}"</span>
  }
  if (Array.isArray(obj)) {
    if (obj.length === 0) return <span className="text-slate-400">[]</span>
    if (depth > 2) return <span className="text-slate-400">[…{obj.length} items]</span>
    return (
      <span>
        <span className="text-slate-400">{'['}</span>
        <div style={{ paddingLeft: 16 }}>
          {obj.slice(0, 5).map((item, i) => (
            <div key={i}>
              {renderJson(item, depth + 1)}
              {i < Math.min(obj.length, 5) - 1 ? <span className="text-slate-500">,</span> : null}
            </div>
          ))}
          {obj.length > 5 && <div className="text-slate-500 text-xs">…{obj.length - 5} more</div>}
        </div>
        <span className="text-slate-400">{']'}</span>
      </span>
    )
  }
  if (typeof obj === 'object') {
    const keys = Object.keys(obj)
    if (keys.length === 0) return <span className="text-slate-400">{'{}'}</span>
    if (depth > 3) return <span className="text-slate-400">{'{'}{keys.length} keys{'}'}</span>
    return (
      <span>
        <span className="text-slate-400">{'{'}</span>
        <div style={{ paddingLeft: 16 }}>
          {keys.map((key, i) => (
            <div key={key}>
              <span className="json-key">"{key}"</span>
              <span className="text-slate-400">: </span>
              {renderJson(obj[key], depth + 1)}
              {i < keys.length - 1 ? <span className="text-slate-500">,</span> : null}
            </div>
          ))}
        </div>
        <span className="text-slate-400">{'}'}</span>
      </span>
    )
  }
  return <span className="text-slate-300">{String(obj)}</span>
}

export default function JsonViewer({ data, maxHeight = '180px' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="relative group">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 text-xs px-2 py-0.5 rounded text-slate-400 hover:text-white hover:bg-slate-600 transition-colors opacity-0 group-hover:opacity-100 z-10"
      >
        {copied ? '✓' : 'copy'}
      </button>
      <div
        className="overflow-auto api-scroll rounded-lg bg-[#0D1117] p-3"
        style={{ maxHeight }}
      >
        <pre className="text-xs font-mono leading-5">{renderJson(data)}</pre>
      </div>
    </div>
  )
}
