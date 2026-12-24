import { useCallback, useEffect, useRef, useState } from 'react'
import { intro, site } from '../content/site.js'
import { finishIntro, introSeen, prefersReducedMotion } from '../lib/intro.js'

const ZOOM = 1.9
const REST_ANGLE = -10
const IDLE_MS = 3000 // pointer idle this long: the glass drifts to the subject by itself
const MIN_HUNT_MS = 800
const HOLD_MS = 250 // how long the subject must stay under the glass
const CENTER_MS = 320
const REVEAL_MS = 3400
const EXIT_MS = 450

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

// Piecewise-linear interpolation: keyframes(0.5, [0, 1], [10, 20]) === 15
function keyframes(t, stops, values) {
  if (t <= stops[0]) return values[0]
  const i = stops.findIndex((stop) => t <= stop)
  if (i === -1) return values.at(-1)
  const local = (t - stops[i - 1]) / (stops[i] - stops[i - 1])
  return values[i - 1] + (values[i] - values[i - 1]) * local
}

const lensRadius = () => Math.round(clamp(Math.min(innerWidth, innerHeight) * 0.12, 82, 104))

const lineClass = (line, col) => {
  const n = (line * 7 + col * 5) % 13
  return n === 0 ? 'head' : n % 4 === 0 ? 'short' : undefined
}

const Newspaper = () => (
  <>
    {intro.columns.map((title, col) => (
      <div key={title} className="intro-col">
        <h2>{title}</h2>
        <hr />
        {Array.from({ length: 60 }, (_, line) => <i key={line} className={lineClass(line, col)} />)}
      </div>
    ))}
    <div className="intro-masthead">
      <b>{intro.kicker}</b>
      <span>{site.name}</span>
      <hr />
    </div>
  </>
)

export default function Intro() {
  const [visible, setVisible] = useState(() => !introSeen() && !prefersReducedMotion())
  const [leaving, setLeaving] = useState(false)
  const [found, setFound] = useState(false)
  const root = useRef(null)
  const el = useRef({})
  const exitTimer = useRef(0)

  const leave = useCallback(() => {
    if (exitTimer.current) return
    setLeaving(true)
    exitTimer.current = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' })
      finishIntro()
      setVisible(false)
    }, EXIT_MS)
  }, [])

  useEffect(() => {
    if (!visible) return
    const els = el.current
    const start = performance.now()
    const pos = { x: -innerWidth * 0.3, y: -innerHeight * 0.2 }
    const target = { ...pos }
    let lastMove = start
    let overSince = 0
    let lockedAt = 0
    let lockedFrom
    let frame

    // x, y: glass offset from the screen centre. t: 0..1 progress of the reveal.
    const draw = (x, y, angle, t) => {
      const r = lensRadius()
      root.current.style.setProperty('--r', `${r}px`)
      if (t > 0.03 && t < 0.2) {
        // double-take shake
        const p = (t - 0.03) / 0.17
        x += Math.sin(p * Math.PI * 11) * 8 * (1 - p)
        y += Math.cos(p * Math.PI * 9) * 5 * (1 - p)
        angle += Math.sin(p * Math.PI * 13) * 5 * (1 - p)
      }
      const cx = innerWidth / 2 + x
      const cy = innerHeight / 2 + y
      const out = keyframes(t, [0.88, 1], [0, 1])
      const fade = out < 0.5 ? 4 * out ** 3 : 1 - (2 - 2 * out) ** 3 / 2

      els.window.style.transform = `translate(${cx - r}px, ${cy - r}px)`
      els.magnified.style.transform = `translate(${r - ZOOM * cx}px, ${r - ZOOM * cy}px) scale(${ZOOM})`
      els.spot.style.transform = `translate(${x}px, ${y}px)`
      els.lens.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg)`
      els.lens.style.opacity = keyframes(t, [0.38, 0.5], [1, 0])
      els.dim.style.opacity = keyframes(t, [0, 0.15], [0, 0.3])
      els.sheet.style.opacity = keyframes(t, [0.35, 0.5], [0, 1])
      els.stamp.style.opacity = keyframes(t, [0.54, 0.59], [0, 1])
      els.stamp.style.transform =
        `translateY(${keyframes(t, [0.54, 0.61], [-54, 0])}px) ` +
        `scale(${keyframes(t, [0.54, 0.61, 0.67, 0.73], [2, 0.8, 1.1, 1])}) ` +
        `rotate(${keyframes(t, [0.54, 0.73], [-14, -10])}deg)`
      els.page.style.transform = `scale(${keyframes(t, [0.88, 0.96, 1], [1, 1.035, 1.02])})`
      els.page.style.opacity = 1 - fade
      els.page.style.filter = fade > 0.002 ? `blur(${fade * 5}px)` : 'none'
    }

    const tick = (now) => {
      if (lockedAt) {
        const p = clamp((now - lockedAt) / CENTER_MS, 0, 1)
        const eased = 1 - (1 - p) ** 3
        const t = clamp((now - lockedAt - CENTER_MS) / REVEAL_MS, 0, 1)
        draw(lockedFrom.x * (1 - eased), lockedFrom.y * (1 - eased), REST_ANGLE + 12 * eased, t)
        if (t === 1) return leave()
      } else {
        if (now - lastMove > IDLE_MS) {
          target.x *= 0.98
          target.y *= 0.98
        }
        pos.x += (target.x - pos.x) * 0.12
        pos.y += (target.y - pos.y) * 0.12
        draw(pos.x, pos.y, REST_ANGLE, 0)

        const over = Math.hypot(pos.x, pos.y) < lensRadius() * 0.6 && now - start > MIN_HUNT_MS
        if (!over) overSince = 0
        else if (!overSince) overSince = now
        else if (now - overSince > HOLD_MS) {
          lockedAt = now
          lockedFrom = { ...pos }
          setFound(true)
        }
      }
      frame = requestAnimationFrame(tick)
    }

    const move = (e) => {
      target.x = e.clientX - innerWidth / 2
      target.y = e.clientY - innerHeight / 2
      lastMove = performance.now()
    }
    const key = (e) => e.key === 'Escape' && leave()

    draw(pos.x, pos.y, REST_ANGLE, 0)
    frame = requestAnimationFrame(tick)
    window.addEventListener('pointermove', move)
    window.addEventListener('keydown', key)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('keydown', key)
    }
  }, [visible, leave])

  if (!visible) return null

  const part = (name) => (node) => { el.current[name] = node }
  const touch = matchMedia('(pointer: coarse)').matches

  return (
    <div ref={root} className={`intro ${leaving ? 'leaving' : ''}`}>
      <div ref={part('page')} className="intro-page" aria-hidden="true">
        <div className="intro-scene base"><Newspaper /></div>
        <div ref={part('window')} className="intro-window">
          <div ref={part('magnified')} style={{ height: '100vh' }}>
            <div className="intro-scene magnified"><Newspaper /></div>
          </div>
        </div>
        <div ref={part('spot')} className="intro-spot" />
        <div ref={part('dim')} className="intro-dim" />
        <div ref={part('lens')} className="intro-lens">
          <div className="handle" />
          <div className="glass" />
          <div className="rim" />
        </div>
        <div className="intro-grain" />
        <div ref={part('sheet')} className="intro-sheet" />
        <div ref={part('stamp')} className="intro-stamp"><span>{intro.stamp}</span></div>
      </div>
      <div className="intro-hint" style={{ opacity: found ? 0 : 1 }}>
        {touch ? 'Drag' : 'Take'} the glass — find the subject
      </div>
      <button type="button" className="intro-skip" onClick={leave}>Skip intro →</button>
    </div>
  )
}
