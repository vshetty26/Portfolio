import { useEffect, useState } from 'react'
import { site } from '../content/site.js'
import { afterIntro, prefersReducedMotion } from '../lib/intro.js'
import { Container } from './ui.jsx'

const today = () => {
  const parts = new Intl.DateTimeFormat(site.dateLocale, {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: site.timeZone,
  }).formatToParts(new Date())
  const get = (type) => parts.find((p) => p.type === type).value
  return `${get('weekday')} ${get('day')} ${get('month')} ${get('year')}`
}

// Types the text out once. The invisible copy reserves the final width.
function Typed({ text }) {
  const [count, setCount] = useState(text.length)

  useEffect(() => {
    if (prefersReducedMotion()) return
    let frame
    const cancel = afterIntro(() => {
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min(1, Math.max(0, now - start) / 600)
        setCount(Math.round(progress * text.length))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    return () => {
      cancel()
      cancelAnimationFrame(frame)
    }
  }, [text])

  return (
    <span className="relative whitespace-nowrap">
      <span className="text-transparent">{text}</span>
      <span className="absolute inset-0" aria-hidden="true">{text.slice(0, count)}</span>
    </span>
  )
}

const Dot = () => <span className="h-[3px] w-[3px] rounded-full bg-ink-soft" />

export default function Masthead() {
  const [date] = useState(today)
  const strip = 'font-gothic text-[11px] font-semibold tracking-[0.14em] text-ink-soft uppercase'
  return (
    <header className="bg-paper pt-[18px]">
      <Container>
        <div className={`flex items-center justify-between gap-4 pb-[9px] ${strip}`}>
          <div className="flex-1">{site.location}</div>
          <div className="flex-1 text-center">{site.edition}</div>
          <div className="flex-1 text-right">{site.established}</div>
        </div>
        <div className="border-t-2 border-ink pt-1.5 pb-1 text-center font-display text-[clamp(40px,8.5vw,104px)] leading-[1.08] tracking-[-0.01em]">
          {site.name}
          <small className="mt-[max(14px,0.26em)] block font-gothic text-[clamp(8px,1.7vw,14px)] font-semibold tracking-[0.2em] text-balance text-ink-soft uppercase sm:tracking-[0.42em]">
            {site.tagline}
          </small>
        </div>
        <div className={`mt-1 flex flex-wrap items-center justify-center gap-x-[22px] gap-y-1 border-y-2 border-ink py-[7px] ${strip}`}>
          <span><Typed text={date} /></span>
          <Dot />
          <span>{site.volume}</span>
          <Dot />
          <span>Selected Works &amp; Notes</span>
          <Dot />
          <span>Price: One Coffee</span>
        </div>
      </Container>
    </header>
  )
}
