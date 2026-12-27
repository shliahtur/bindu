import { useSyncExternalStore } from 'react'
import './App.css'

const motionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotionPreference(callback) {
  const media = window.matchMedia(motionQuery)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function App() {
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  )

  return (
    <main>
      <header className="hero">
        <div className="hero__video" aria-hidden="true">
          {!reducedMotion && (
            <iframe
              src="https://player.vimeo.com/video/1257711849?background=1&autoplay=1&loop=1&muted=1"
              allow="autoplay; fullscreen; picture-in-picture"
              title="Bindu"
              tabIndex="-1"
            />
          )}
        </div>
        <div className="hero__shade" aria-hidden="true" />

        <div className="hero__content">
          <div className="hero__topline">
            <span className="brand">bindu<span className="brand__dot">.</span></span>
            <span className="eyebrow">A moment to be</span>
          </div>

          <div className="hero__center">
            <span className="hero__symbol" aria-hidden="true"><span /></span>
            <p className="hero__intro">A little space to</p>
            <h1>come back<br /><em>to yourself.</em></h1>
          </div>

          <div className="hero__bottomline">
            <span>Pause. Breathe. Be.</span>
            <span className="hero__bottom-mark" aria-hidden="true">✳</span>
            <span>Here &amp; now</span>
          </div>
        </div>
      </header>
    </main>
  )
}

export default App