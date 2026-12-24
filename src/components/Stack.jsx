import { stack } from '../content/site.js'
import Reveal from './Reveal.jsx'
import { Container, SectionHeading } from './ui.jsx'

const columns = 'sm:grid-cols-[2.4fr_1fr_1fr_1.3fr]'

const Finding = ({ primary, index }) => (
  <span
    className={`rv-stampchild border-2 px-2 py-0.5 font-gothic text-[10px] font-black tracking-[0.14em] uppercase ${
      primary ? '-rotate-[1.5deg] border-stamp text-stamp' : `border-ink/60 ${index % 2 ? '-rotate-1' : 'rotate-1'}`
    }`}
  >
    {primary ? 'Primary tool' : 'In use'}
  </span>
)

export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-[58px] py-14 sm:py-[76px]">
      <Container>
        <SectionHeading {...stack} />
        <div className="border-2 border-ink">
          <div className={`label hidden bg-ink text-[11px] tracking-[0.12em] text-paper sm:grid ${columns}`}>
            {stack.columns.map((name) => (
              <span key={name} className="border-r border-paper/25 px-4 py-[9px] last:border-r-0 last:text-right">{name}</span>
            ))}
          </div>
          {stack.rows.map((row, i) => (
            <Reveal
              key={row.name}
              effect="settle"
              delay={i * 40}
              className={`grid gap-2 border-ink/25 px-3.5 py-3.5 font-mono border-t hover:bg-paper-warm sm:items-center sm:gap-0 sm:p-0 ${columns}`}
            >
              <span className="flex min-w-0 items-baseline justify-between gap-3 sm:block sm:border-r sm:border-ink/25 sm:px-4 sm:py-[11px]">
                <span className="truncate font-display text-[19px] sm:tracking-[-0.01em]">{row.name}</span>
                <span className="label shrink-0 text-[10px] tracking-[0.14em] text-ink-soft sm:hidden">{row.code}</span>
              </span>
              <span className="hidden border-r border-ink/25 px-4 py-[11px] text-[13px] text-ink-soft sm:block">{row.code}</span>
              <span className="text-[12px] tracking-[0.08em] text-ink-soft uppercase sm:border-r sm:border-ink/25 sm:px-4 sm:py-[11px] sm:text-[13px] sm:tracking-normal sm:text-ink sm:normal-case">
                {row.detected}
              </span>
              <span className="sm:px-4 sm:py-[9px] sm:text-right"><Finding primary={row.primary} index={i} /></span>
            </Reveal>
          ))}
        </div>
        <p className="mt-3 font-gothic text-[11px] font-medium tracking-[0.04em] text-ink-soft sm:text-right">{stack.footnote}</p>
      </Container>
    </section>
  )
}
