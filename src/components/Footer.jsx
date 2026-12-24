import { FingerprintIcon, GithubLogoIcon, LinkedinLogoIcon } from '@phosphor-icons/react'
import { footer, nav, site } from '../content/site.js'
import { replayIntro } from '../lib/intro.js'
import { Container } from './ui.jsx'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const linkClass = 'link-pencil bright mb-2.5 block w-fit text-[15px]'
const iconClass = 'flex h-10 w-10 items-center justify-center border border-paper/45 text-paper transition-colors'

const Column = ({ title, children }) => (
  <div>
    <h4 className="label mb-3.5 text-[11px] tracking-[0.14em] text-paper/60">{title}</h4>
    {children}
  </div>
)

export default function Footer() {
  return (
    <footer className="border-t-[6px] border-ink bg-ink pt-14 pb-[30px] text-paper">
      <Container>
        <div className="border-b border-paper/30 pb-[22px] text-center font-display text-[clamp(42px,7vw,82px)] leading-[0.9] tracking-[-0.01em]">
          {site.name}
        </div>
        <div className="grid grid-cols-1 gap-8 pt-[30px] min-[600px]:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <p className="max-w-[34ch] text-[15px] leading-[1.6] text-paper/78">{footer.blurb}</p>
          <Column title="Sections">
            {nav.map(({ id, footerLabel }) => <a key={id} className={linkClass} href={`#${id}`}>{footerLabel}</a>)}
          </Column>
          <Column title="The Desk">
            <p className="mb-2.5 text-[15px]">{site.location}</p>
            <p className="mb-2.5 text-[15px]">{footer.zone}</p>
            <a className={linkClass} href={`mailto:${site.email}`}>{site.email}</a>
          </Column>
          <Column title="Wire Services">
            <a className={linkClass} href={site.github} {...external}>GitHub</a>
            <a className={linkClass} href={site.linkedin} {...external}>LinkedIn</a>
          </Column>
        </div>
        <div className="mt-12 flex justify-center">
          <span aria-hidden="true" className="-rotate-6 border-4 border-stamp-bright px-6 py-2 font-gothic text-[15px] font-black tracking-[0.3em] text-stamp-bright uppercase [filter:url(#rough)]">
            {footer.stamp}
          </span>
        </div>
        <div className="mt-8 flex flex-col items-center gap-4 border-t border-paper/30 pt-5 font-gothic text-[11px] font-medium tracking-[0.1em] text-paper/70 uppercase min-[600px]:flex-row min-[600px]:justify-between">
          <span>© {new Date().getFullYear()} {site.paperName} · All rights reserved · Printed in {site.city}</span>
          <div className="flex gap-2.5">
            <a className={`${iconClass} hover:bg-paper hover:text-ink`} href={site.github} aria-label="GitHub" {...external}>
              <GithubLogoIcon weight="bold" className="h-[18px] w-[18px]" />
            </a>
            <a className={`${iconClass} hover:bg-paper hover:text-ink`} href={site.linkedin} aria-label="LinkedIn" {...external}>
              <LinkedinLogoIcon weight="bold" className="h-[18px] w-[18px]" />
            </a>
            <button
              type="button"
              title="Reopen the case"
              aria-label="Reopen the case — replay the intro"
              onClick={replayIntro}
              className={`${iconClass} hover:border-stamp-bright hover:text-stamp-bright`}
            >
              <FingerprintIcon weight="duotone" className="h-[22px] w-[22px]" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
