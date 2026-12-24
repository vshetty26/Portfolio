import { Link, useParams } from 'react-router-dom'
import ExhibitPhoto from '../components/ExhibitPhoto.jsx'
import Reveal from '../components/Reveal.jsx'
import { Container } from '../components/ui.jsx'
import projects from '../content/projects.json'
import { hero, site } from '../content/site.js'
import NotFound from './NotFound.jsx'

const factLabel = 'label text-[11px] text-ink-soft'
const endButton = 'label inline-block border-2 border-ink px-5 py-3 text-xs tracking-[0.14em] transition-colors'

export default function CaseFile() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />

  const file = project.caseFile
  const back = { to: `/#exhibit-${slug}`, viewTransition: true }

  return (
    // key: remount when moving between related exhibits so reveals replay
    <main key={slug} className="relative z-[1] overflow-x-clip">
      <title>{`${project.title} — ${site.name}`}</title>
      <header className="pt-[18px]">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-[9px] font-gothic text-[11px] font-semibold tracking-[0.14em] text-ink-soft uppercase">
            <Link {...back} className="link-pencil font-bold text-ink">← Back to the case</Link>
            <span>{site.paperName} · Case Files</span>
            <span>Filed from {site.city}</span>
          </div>
          <div className="pt-8">
            <Reveal as="span" effect="settle" className="label block text-xs tracking-[0.18em] text-stamp">{file.kicker}</Reveal>
            <Reveal effect="settle" delay={60}>
              <h1 className="mt-2 max-w-[18ch] font-display text-[clamp(36px,6vw,74px)] leading-[1.02] tracking-[-0.02em]">{file.headline}</h1>
            </Reveal>
            <Reveal as="p" effect="settle" delay={140} className="mt-4 max-w-[52ch] border-l-4 border-ink pl-[18px] text-[clamp(17px,1.8vw,21px)] leading-[1.5] text-ink-soft italic">
              {file.standfirst}
            </Reveal>
            <Reveal as="p" effect="settle" delay={200} className="mt-4 font-gothic text-xs font-semibold tracking-[0.06em] text-ink-soft uppercase">
              By <b className="text-ink">{hero.byline}</b> {'\u00a0·\u00a0'} {file.date}
            </Reveal>
          </div>
          <figure className="mt-7">
            <ExhibitPhoto
              detail
              image={project.image}
              alt={file.imageAlt}
              label={project.exhibit}
              caption={file.caption}
              frameClass="aspect-[2/1] w-full"
              transitionName="exhibit"
            />
          </figure>
        </Container>
      </header>

      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 min-[940px]:grid-cols-[1.6fr_1fr]">
            <Reveal
              as="article"
              effect="settle"
              className="dropcap justify-text text-[16.5px] leading-[1.65] min-[600px]:columns-2 min-[600px]:gap-9 min-[600px]:[column-rule:1px_solid_rgba(22,20,15,0.25)]"
            >
              {file.body.map((block, i) =>
                block.quote ? (
                  <blockquote key={i} className="my-6 border-y-2 border-ink py-4 text-center font-display text-[24px] leading-[1.25] italic [column-span:all]">
                    {block.quote}
                  </blockquote>
                ) : (
                  <p key={i} className="mb-4 last:mb-0">{block}</p>
                ),
              )}
            </Reveal>

            <Reveal effect="settle" delay={120} className="border-2 border-ink">
              <div className="label bg-ink px-4 py-[9px] text-[11px] tracking-[0.12em] text-paper">{file.panelTitle}</div>
              {file.facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[1fr_1.4fr] gap-3 border-t border-ink/25 px-4 py-3">
                  <span className={`${factLabel} tracking-[0.1em]`}>{label}</span>
                  <span className="font-mono text-[13px]">{value}</span>
                </div>
              ))}
              <div className="border-t border-ink/25 bg-paper-warm px-4 py-4">
                <p className={`${factLabel} mb-3 tracking-[0.12em]`}>Related exhibits</p>
                {projects.filter((p) => file.related.includes(p.slug)).map((p) => (
                  <Link key={p.slug} to={`/case-files/${p.slug}`} className="link-pencil mb-2 block w-fit text-[15px] last:mb-0">
                    {p.exhibit} — {p.title}
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t-4 border-ink pt-5">
            <Link {...back} className={`${endButton} hover:bg-ink hover:text-paper`}>← Back to the case</Link>
            {file.cta && (
              <a href={file.cta.href} target="_blank" rel="noopener noreferrer" className={`${endButton} bg-ink text-paper hover:bg-paper hover:text-ink`}>
                {file.cta.label}
              </a>
            )}
          </div>
        </Container>
      </section>
    </main>
  )
}
