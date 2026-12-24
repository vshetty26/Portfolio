import { Link, useViewTransitionState } from 'react-router-dom'
import projects from '../content/projects.json'
import { work } from '../content/site.js'
import ExhibitPhoto from './ExhibitPhoto.jsx'
import Reveal from './Reveal.jsx'
import { Container, SectionHeading } from './ui.jsx'

const Kicker = ({ project }) => (
  <>
    <span className="label text-[11px] tracking-[0.14em] text-stamp">{project.exhibit}</span>
    <span className="mt-3 font-gothic text-[11px] font-extrabold tracking-[0.14em] uppercase">{project.kicker}</span>
  </>
)

const Tags = ({ tags }) => (
  <div className="mt-[18px] mb-4 flex flex-wrap gap-1.5">
    {tags.map((tag) => (
      <span key={tag} className="border border-ink px-2.5 py-[3px] font-mono text-[11px] font-medium">{tag}</span>
    ))}
  </div>
)

const CardFooter = ({ project }) => (
  <div className="flex items-center justify-between gap-3 border-t border-ink/25 pt-3.5">
    <span className="font-mono text-xs text-ink-soft">{project.meta}</span>
    {/* ::after stretches the link over the whole card */}
    <Link
      to={`/case-files/${project.slug}`}
      viewTransition
      aria-label={`Open case file: ${project.title}`}
      className="label inline-flex items-center gap-1.5 border-b-[1.5px] border-stamp pb-0.5 text-xs tracking-[0.08em] text-stamp after:absolute after:inset-0 after:content-['']"
    >
      Open case file <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
    </Link>
  </div>
)

function Photo({ project, frameClass }) {
  const morphing = useViewTransitionState(`/case-files/${project.slug}`)
  return (
    <ExhibitPhoto
      image={project.image}
      alt={project.title}
      label={project.exhibit}
      caption={`recovered from ${project.source}`}
      frameClass={frameClass}
      transitionName={morphing ? 'exhibit' : undefined}
    />
  )
}

const Featured = ({ project }) => (
  <article
    id={`exhibit-${project.slug}`}
    className="group relative flex scroll-mt-20 flex-col items-stretch gap-8 border-b border-ink/25 py-7 transition-colors hover:bg-paper-warm min-[940px]:flex-row"
  >
    <Reveal effect="develop" className="w-full self-start min-[940px]:w-[46%] min-[940px]:flex-none">
      <Photo project={project} frameClass="aspect-video min-[940px]:aspect-auto min-[940px]:h-[272px]" />
    </Reveal>
    <Reveal effect="settle" delay={80} className="flex flex-1 flex-col">
      <Kicker project={project} />
      <h3 className="mt-2 font-display text-[clamp(30px,3.6vw,46px)] leading-[1.06] tracking-[-0.01em]">{project.title}</h3>
      <p className="justify-text mt-3.5 mb-auto max-w-[60ch] text-[17px] leading-[1.55] text-ink-soft">{project.summary}</p>
      <Tags tags={project.tags} />
      <CardFooter project={project} />
    </Reveal>
  </article>
)

// Column rules between cards: none after the last card in each row, at 2 and 3 columns
const cardRules =
  'min-[600px]:max-[939px]:odd:border-r min-[600px]:max-[939px]:odd:pr-[26px] ' +
  'min-[940px]:not-nth-[3n]:border-r min-[940px]:not-nth-[3n]:pr-[26px]'

const Card = ({ project, index }) => (
  <Reveal
    as="article"
    effect="settle"
    delay={(index % 3) * 60}
    id={`exhibit-${project.slug}`}
    className={`group relative flex scroll-mt-20 flex-col border-t border-ink/25 py-[26px] hover:bg-paper-warm ${cardRules}`}
  >
    <Kicker project={project} />
    <h3 className="mt-2 min-h-[calc(2*28px*1.06)] font-display text-[28px] leading-[1.06] tracking-[-0.01em]">{project.title}</h3>
    <div className="mt-4"><Photo project={project} frameClass="h-[176px]" /></div>
    <p className="justify-text mt-3.5 mb-auto text-[15px] leading-[1.55] text-ink-soft">{project.summary}</p>
    <Tags tags={project.tags} />
    <CardFooter project={project} />
  </Reveal>
)

export default function Work() {
  const [featured, ...rest] = projects
  return (
    <section id="work" className="scroll-mt-[58px] py-[76px]">
      <Container>
        <SectionHeading {...work} />
        <Featured project={featured} />
        <div className="grid grid-cols-1 min-[600px]:grid-cols-2 min-[940px]:grid-cols-3">
          {rest.map((project, i) => <Card key={project.slug} project={project} index={i} />)}
        </div>
      </Container>
    </section>
  )
}
