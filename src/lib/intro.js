// Shared "has the intro finished?" state, remembered for the browser session.
const KEY = 'intro-seen'
const DONE = 'intro-done'

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export const introSeen = () => document.documentElement.classList.contains(KEY)

export function finishIntro() {
  try { sessionStorage.setItem(KEY, '1') } catch { /* private mode: just replays next load */ }
  document.documentElement.classList.add(KEY)
  window.dispatchEvent(new Event(DONE))
}

export function replayIntro() {
  try { sessionStorage.removeItem(KEY) } catch { /* nothing stored */ }
  window.location.assign('/')
}

// Run callback now, or as soon as the intro is out of the way. Returns a cleanup.
export function afterIntro(callback) {
  if (introSeen() || prefersReducedMotion() || !document.querySelector('.intro')) {
    callback()
    return () => {}
  }
  window.addEventListener(DONE, callback, { once: true })
  return () => window.removeEventListener(DONE, callback)
}
