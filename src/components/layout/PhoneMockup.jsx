/**
 * iPhone-style phone mockup frame.
 */
export default function PhoneMockup({ children }) {
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
      {/* Outer shell */}
      <div
        style={{
          width: 375,
          height: 760,
          background: 'linear-gradient(160deg, #2c2c2e 0%, #1c1c1e 100%)',
          borderRadius: 54,
          padding: 12,
          boxShadow:
            '0 0 0 1px rgba(255,255,255,.07), 0 48px 96px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.1)',
          flexShrink: 0,
          position: 'relative',
        }}
      >
        {/* Volume buttons (left) */}
        {[106, 136, 168].map((top, i) => (
          <div key={i}
            style={{
              position: 'absolute', left: -3, top,
              width: 3, height: i === 0 ? 20 : 30,
              background: '#3a3a3c', borderRadius: '2px 0 0 2px',
            }}
          />
        ))}
        {/* Power button (right) */}
        <div style={{
          position: 'absolute', right: -3, top: 130,
          width: 3, height: 42,
          background: '#3a3a3c', borderRadius: '0 2px 2px 0',
        }} />

        {/* Screen */}
        <div
          style={{
            width: '100%', height: '100%',
            borderRadius: 44,
            overflow: 'hidden',
            background: '#f2f2f7',
            position: 'relative',
          }}
        >
          {/* Dynamic Island */}
          <div style={{
            position: 'absolute', top: 12, left: '50%',
            transform: 'translateX(-50%)',
            width: 116, height: 32,
            background: '#000', borderRadius: 18,
            zIndex: 50,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#1c1c1e' }} />
            <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#1c1c1e' }} />
          </div>

          {/* Screen content */}
          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            {children}
          </div>

          {/* Home bar */}
          <div style={{
            position: 'absolute', bottom: 8, left: '50%',
            transform: 'translateX(-50%)',
            width: 120, height: 4,
            background: 'rgba(0,0,0,.25)', borderRadius: 2,
            zIndex: 50,
          }} />
        </div>
      </div>
    </div>
  )
}
