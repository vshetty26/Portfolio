import { useEffect, useState } from 'react'
import { ArrowUpRightIcon, GithubLogoIcon, MapPinIcon } from '@phosphor-icons/react'
import { nav, site } from '../content/site.js'
import { Button, Container } from './ui.jsx'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const close = () => setOpen(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    nav.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    const onScroll = () => window.scrollY < 120 && setActive('')
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const bar = 'h-0.5 w-5 bg-ink transition duration-200'

  return (
    <div className="nav-wrap sticky top-0 z-40 border-b-2 border-ink bg-paper">
      <Container>
        <nav className="flex min-h-[50px] items-center justify-between gap-[18px] py-[9px]">
          <button
            type="button"
            className="font-display text-[22px] tracking-[-0.01em] whitespace-nowrap"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            {site.name}
          </button>
          <div className="hidden items-center gap-[26px] min-[940px]:flex">
            {nav.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`border-b-2 pb-0.5 font-gothic text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-150 hover:border-ink ${active === id ? 'border-ink' : 'border-transparent'}`}
              >
                {label}
              </a>
            ))}
            <Button size="sm" href="#contact">{site.hireLabel}</Button>
          </div>
          <div className="flex items-center gap-3 min-[940px]:hidden">
            <span className="hidden min-[460px]:inline-flex">
              <Button size="sm" href="#contact">{site.hireLabel}</Button>
            </span>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="flex h-[42px] w-[42px] flex-none flex-col items-center justify-center gap-[5px] border-2 border-ink"
            >
              <span className={`${bar} ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`${bar} ${open ? 'opacity-0' : ''}`} />
              <span className={`${bar} ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </button>
          </div>
        </nav>

        <div
          inert={!open}
          className={`overflow-hidden transition-all duration-200 min-[940px]:hidden ${open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="border-t-2 border-ink pt-1.5 pb-4">
            {nav.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={close}
                className="flex items-center justify-between border-b border-ink/25 px-0.5 py-[15px] font-display text-[30px] tracking-[-0.01em]"
              >
                {label}
                <ArrowUpRightIcon weight="bold" className="h-[18px] w-[18px] text-ink-soft" />
              </a>
            ))}
            <div className="mt-[18px]">
              <Button size="md" href="#contact" onClick={close}>{site.hireLabel} →</Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-[18px] gap-y-2 font-gothic text-[11px] font-semibold tracking-[0.1em] text-ink-soft uppercase">
              <span className="inline-flex items-center gap-[7px]">
                <MapPinIcon weight="fill" className="h-3.5 w-3.5" /> {site.locationShort}
              </span>
              <a className="inline-flex items-center gap-[7px]" href={site.github} target="_blank" rel="noopener noreferrer">
                <GithubLogoIcon weight="bold" className="h-3.5 w-3.5" /> {site.github.replace('https://', '')}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
