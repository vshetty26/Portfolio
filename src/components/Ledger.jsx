import Reveal from './Reveal.jsx'
import { Container, SectionHeading } from './ui.jsx'

export default function Ledger({ data }) {
  return (
    <section id={data.id} className="py-[76px]">
      <Container>
        <SectionHeading {...data} />
        <div className="border-t-2 border-ink">
          {data.entries.map((entry, i) => (
            <Reveal
              key={entry.role}
              effect="settle"
              delay={i * 120}
              className="grid grid-cols-1 items-baseline gap-1.5 border-b border-ink/25 px-1 py-[22px] min-[600px]:grid-cols-[170px_1fr_0.9fr] min-[600px]:gap-6"
            >
              <div className="font-mono text-[13px] text-ink-soft"><span className="rv-stampchild">{entry.dates}</span></div>
              <div className="font-display text-[24px] leading-[1.1]">
                {entry.role}
                <b className="label mt-1.5 block text-xs tracking-[0.12em] text-ink-soft">{entry.company}</b>
              </div>
              <div className="text-[15px] leading-[1.55] text-ink-soft">{entry.text}</div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
