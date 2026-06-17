export function AppCard({ app }) {
  const isAvailable = app.status === 'available'
  const isBeta      = app.status === 'beta'
  const isSoon      = app.status === 'coming-soon'

  return (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-sm border transition-all duration-200 ${
      isSoon ? 'opacity-60' : 'hover:-translate-y-1 hover:shadow-lg'
    }`} style={{ borderColor: 'rgba(27,92,84,0.08)' }}>

      {/* Color banner */}
      <div className="h-2" style={{
        background: isSoon
          ? 'linear-gradient(90deg, #999, #bbb)'
          : `linear-gradient(90deg, ${app.color}, ${app.color}cc)`
      }} />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-md"
            style={{ background: isSoon ? 'linear-gradient(135deg,#999,#bbb)' : `linear-gradient(135deg, ${app.color}, ${app.color}cc)` }}>
            {app.icon}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg leading-tight" style={{ fontFamily: "'DM Serif Display', serif", color: '#1A2B29' }}>
              {app.name}
            </h3>
            <p className="text-xs mt-0.5" style={{ color: '#5C7A77' }}>
              {app.college} · Capstone {app.year}
            </p>
          </div>

          {/* Status / version badge */}
          {isSoon ? (
            <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-gray-100 text-gray-500 flex-shrink-0">
              Soon
            </span>
          ) : isBeta ? (
            <span className="text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0"
              style={{ background: '#fff8e1', color: '#E67E22' }}>
              Beta
            </span>
          ) : (
            <span className="text-xs px-2.5 py-1 rounded-full font-mono flex-shrink-0"
              style={{ background: '#F4F9F8', color: '#7AA69F' }}>
              {app.version}
            </span>
          )}
        </div>

        {/* Tagline */}
        <p className="text-sm font-medium mb-1" style={{ color: '#1A2B29' }}>{app.tagline}</p>

        {/* Description */}
        <p className="text-sm leading-relaxed mb-4" style={{ color: '#5C7A77' }}>
          {app.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {app.tags.map(tag => (
            <span key={tag} className="text-xs px-2.5 py-1 rounded-full border font-medium"
              style={{ background: '#F4F9F8', color: app.color, borderColor: `${app.color}25` }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Download buttons */}
        {isSoon ? (
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>⏳</span> In development
          </div>
        ) : (
          <div className="flex gap-3">
            {/* Android */}
            <a
              href={app.downloads.android ?? '#'}
              download
              onClick={e => !app.downloads.android && e.preventDefault()}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all ${
                app.downloads.android
                  ? 'text-white hover:opacity-90 active:scale-95'
                  : 'opacity-40 cursor-not-allowed'
              }`}
              style={{ background: app.downloads.android ? app.color : '#999' }}
            >
              <span>🤖</span> Android
            </a>

            {/* iOS */}
            <a
              href={app.downloads.ios ?? '#'}
              download
              onClick={e => !app.downloads.ios && e.preventDefault()}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold border-2 transition-all ${
                app.downloads.ios
                  ? 'hover:opacity-90 active:scale-95'
                  : 'opacity-40 cursor-not-allowed'
              }`}
              style={{
                color: app.color,
                borderColor: app.color,
                background: 'transparent',
              }}
            >
              <span>🍎</span> iOS
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
