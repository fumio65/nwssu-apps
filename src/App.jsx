import { useState } from 'react'
import { APPS } from './data/apps'
import { AppCard } from './components/AppCard'
import { InstallGuide } from './components/InstallGuide'
import './index.css'

const COLLEGES = ['All', ...new Set(APPS.map(a => a.college))]

export default function App() {
  const [search,  setSearch]  = useState('')
  const [college, setCollege] = useState('All')

  const filtered = APPS.filter(app => {
    const matchesCollege = college === 'All' || app.college === college
    const matchesSearch  = app.name.toLowerCase().includes(search.toLowerCase()) ||
                           app.tagline.toLowerCase().includes(search.toLowerCase())
    return matchesCollege && matchesSearch
  })

  const available = filtered.filter(a => a.status !== 'coming-soon')
  const upcoming  = filtered.filter(a => a.status === 'coming-soon')

  return (
    <div className="min-h-screen" style={{ background: '#F4F9F8' }}>

      {/* ── Header ───────────────────────────── */}
      <header style={{ background: '#0F3D38', borderBottom: '3px solid #C8A84B' }}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-xl flex-shrink-0"
            style={{ border: '2px solid #C8A84B' }}>
            🎓
          </div>
          <div className="flex-1">
            <h1 className="text-white font-bold text-base leading-tight"
              style={{ fontFamily: "'DM Serif Display', serif" }}>
              Northwest Samar State University
            </h1>
            <p className="text-xs mt-0.5" style={{ color: '#7AA69F' }}>
              College of Computing and Information Sciences
            </p>
          </div>
          <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full border"
            style={{ color: '#C8A84B', borderColor: '#C8A84B' }}>
            App Portal
          </span>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────── */}
      <section className="py-20 px-6 text-center" style={{
        background: 'linear-gradient(160deg, #1B5C54 0%, #0F3D38 100%)',
      }}>
        <p className="text-xs font-semibold tracking-widest uppercase mb-4"
          style={{ color: '#C8A84B' }}>
          Official NWSSU Applications
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: "'DM Serif Display', serif", lineHeight: 1.15 }}>
          Student Apps,<br />Built at NWSSU
        </h2>
        <p className="text-base max-w-md mx-auto mb-8"
          style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
          Mobile applications developed by NWSSU students and faculty. Download directly — no app store required.
        </p>

        {/* Search */}
        <div className="max-w-sm mx-auto">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search apps…"
            className="w-full px-5 py-3 rounded-full text-sm outline-none"
            style={{ background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
          />
        </div>
      </section>

      {/* ── Main Content ─────────────────────── */}
      <main className="max-w-5xl mx-auto px-6 py-12">

        {/* College filter */}
        {COLLEGES.length > 2 && (
          <div className="flex gap-2 flex-wrap mb-8">
            {COLLEGES.map(c => (
              <button
                key={c}
                onClick={() => setCollege(c)}
                className="text-xs px-4 py-2 rounded-full font-medium transition-colors"
                style={{
                  background: college === c ? '#1B5C54' : 'white',
                  color: college === c ? 'white' : '#1B5C54',
                  border: '1.5px solid #1B5C54',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* Available apps */}
        {available.length > 0 && (
          <>
            <SectionLabel>{available.length} app{available.length !== 1 ? 's' : ''} available</SectionLabel>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
              {available.map(app => <AppCard key={app.id} app={app} />)}
            </div>
          </>
        )}

        {/* Upcoming apps */}
        {upcoming.length > 0 && (
          <>
            <SectionLabel>Coming soon</SectionLabel>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {upcoming.map(app => <AppCard key={app.id} app={app} />)}
            </div>
          </>
        )}

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-20 gap-3">
            <span className="text-5xl">🔍</span>
            <p className="text-sm" style={{ color: '#7AA69F' }}>No apps match your search.</p>
          </div>
        )}
      </main>

      {/* ── Install Guide ─────────────────────── */}
      <InstallGuide />

      {/* ── Footer ───────────────────────────── */}
      <footer className="py-8 px-6 text-center" style={{ background: '#0a2826' }}>
        <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.3)' }}>
          Northwest Samar State University — College of Computing and Information Sciences<br />
          Calbayog City, Samar, Philippines ·{' '}
          <a href="https://nwssu.edu.ph" target="_blank" rel="noopener"
            className="hover:text-white transition-colors" style={{ color: '#7AA69F' }}>
            nwssu.edu.ph
          </a>
        </p>
      </footer>

    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <p className="text-xs font-semibold tracking-widest uppercase flex-shrink-0"
        style={{ color: '#7AA69F' }}>
        {children}
      </p>
      <div className="flex-1 h-px" style={{ background: 'rgba(122,166,159,0.25)' }} />
    </div>
  )
}
