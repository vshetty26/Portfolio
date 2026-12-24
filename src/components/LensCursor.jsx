import { useEffect, useRef } from 'react'
import { afterIntro, prefersReducedMotion } from '../lib/intro.js'

// Small magnifying glass that trails the pointer over anything clickable.
export default function LensCursor() {
  const ref = useRef(null)

  useEffect(() => {
    if (matchMedia('(hover: none)').matches || prefersReducedMotion()) return
    const move = (e) => {
      const el = ref.current
      if (!el) return
      el.style.transform = `translate(${e.clientX + 12}px, ${e.clientY + 14}px)`
      el.style.opacity = e.target instanceof Element && e.target.closest('a, button') ? 1 : 0
    }
    const cancel = afterIntro(() => window.addEventListener('pointermove', move, { passive: true }))
    return () => {
      cancel()
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[9000] opacity-0 transition-opacity duration-150">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" className="drop-shadow-sm">
        <circle cx="10.5" cy="10.5" r="7" stroke="#16140f" strokeWidth="2.5" fill="rgb(251 250 245 / 0.55)" />
        <path d="M15.8 15.8 23 23" stroke="#16140f" strokeWidth="3" strokeLinecap="round" />
        <circle cx="8.4" cy="8.2" r="2.1" fill="rgb(251 250 245 / 0.85)" />
      </svg>
    </div>
  )
}
