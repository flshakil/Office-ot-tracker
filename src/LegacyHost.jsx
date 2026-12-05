import { useEffect, useState } from 'react'

// Phase 1: the original application code runs unchanged as a classic script
// (public/app-legacy.js). React hosts it and shows a message if it cannot load.
export default function LegacyHost() {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (window.__otLegacyLoaded) return
    window.__otLegacyLoaded = true
    const s = document.createElement('script')
    s.src = import.meta.env.BASE_URL + 'app-legacy.js?v=' + __BUILD_ID__
    s.onerror = () => setFailed(true)
    document.body.appendChild(s)
  }, [])

  if (!failed) return null
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 999, display: 'grid', placeItems: 'center', background: '#fff', color: '#111', padding: 24, textAlign: 'center' }}>
      <div>
        <h2>Could not start the app</h2>
        <p>Please check your internet connection and reload the page.</p>
      </div>
    </div>
  )
}
