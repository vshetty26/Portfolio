import { hero } from '../content/site.js'
import Reveal from './Reveal.jsx'
import { Button, Container, RichText } from './ui.jsx'

// Borders for the 2x2 (mobile) / 1x4 (desktop) stat grid
const statBorders = [
  'border-r border-b min-[600px]:border-b-0',
  'border-b min-[600px]:border-r min-[600px]:border-b-0',
  'border-r',
  '',
]

export default function Hero() {
  return (
    <section className="pt-[30px] pb-2">
      <Container>
        <div className="label mb-[18px] flex items-center justify-between gap-4 border-b border-ink/25 pb-[9px] text-[11px] tracking-[0.16em] text-ink-soft">
          {hero.strip.map((text) => <span key={text}>{text}</span>)}
        </div>
        <div className="grid grid-cols-1 items-start gap-10 min-[940px]:grid-cols-[1.55fr_1fr]">
          <div>
            <Reveal as="span" effect="settle" className="label block text-xs tracking-[0.18em]">{hero.kicker}</Reveal>
            <Reveal effect="settle" delay={60}>
              <h1 className="mt-1 font-display text-[clamp(40px,6.6vw,86px)] leading-none tracking-[-0.02em]">
                {hero.headline} <em>{hero.headlineEmphasis}</em>
              </h1>
            </Reveal>
            <Reveal as="p" effect="settle" delay={140} className="mt-5 max-w-[30ch] border-l-4 border-ink pl-[18px] text-[clamp(18px,2vw,23px)] leading-[1.45] text-ink-soft italic">
              {hero.standfirst}
            </Reveal>
            <Reveal as="p" effect="settle" delay={200} className="mt-5 font-gothic text-xs font-semibold tracking-[0.06em] text-ink-soft uppercase">
              By <b className="text-ink">{hero.byline}</b> {'\u00a0·\u00a0'} {hero.bylineNote}
            </Reveal>
            <Reveal effect="settle" delay={260} className="mt-[22px] flex flex-wrap gap-3">
              <Button href="#work">Read the work →</Button>
              <Button href="#contact" variant="outline">Get in touch</Button>
            </Reveal>
            <Reveal effect="settle" delay={320} className="mt-[30px] grid grid-cols-2 border-y-2 border-ink min-[600px]:grid-cols-4">
              {hero.stats.map(({ value, label }, i) => (
                <div key={label} className={`border-ink/25 px-[18px] py-4 ${statBorders[i]}`}>
                  <div className="font-display text-[clamp(22px,2.3vw,32px)] leading-none whitespace-nowrap">{value}</div>
                  <div className="mt-[7px] font-gothic text-[11px] font-semibold tracking-[0.12em] text-ink-soft uppercase">{label}</div>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="border-t-2 border-ink pt-[22px] min-[940px]:border-t-0 min-[940px]:border-l min-[940px]:border-ink/25 min-[940px]:pt-0 min-[940px]:pl-[34px]">
            <Reveal effect="develop" delay={180} className="aspect-square w-full overflow-hidden border-2 border-ink bg-paper">
              <img src={hero.portrait.src} alt={hero.portrait.alt} fetchPriority="high" className="h-full w-full object-cover mix-blend-multiply" />
            </Reveal>
            <Reveal as="p" effect="settle" delay={240} className="mt-2 font-gothic text-[11px] leading-[1.4] font-medium tracking-[0.04em] text-ink-soft">
              <b className="tracking-[0.1em] text-ink uppercase">Pictured:</b> {hero.portrait.caption}
            </Reveal>
            <Reveal effect="settle" delay={300} className="dropcap justify-text mt-[18px] text-[16px] leading-[1.6]">
              {hero.about.map((text) => <p key={text} className="mb-3"><RichText>{text}</RichText></p>)}
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
