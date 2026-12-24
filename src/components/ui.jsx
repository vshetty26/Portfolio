import Reveal from './Reveal.jsx'

export const Container = ({ className = '', children }) => (
  <div className={`mx-auto max-w-[1180px] px-5 sm:px-[30px] ${className}`}>{children}</div>
)

const buttonSizes = {
  sm: 'px-[15px] py-2 text-[11.5px]',
  md: 'px-[22px] py-3 text-[13px]',
  lg: 'px-7 py-[15px] text-[14px]',
}

export function Button({ as: Tag = 'a', variant = 'primary', size = 'lg', className = '', ...props }) {
  const colors =
    variant === 'primary'
      ? 'bg-ink text-paper hover:bg-transparent hover:text-ink'
      : 'bg-transparent text-ink hover:bg-ink hover:text-paper'
  return (
    <Tag
      className={`label inline-flex items-center gap-2.5 border-2 border-ink tracking-[0.1em] whitespace-nowrap transition-colors duration-150 ${colors} ${buttonSizes[size]} ${className}`}
      {...props}
    />
  )
}

export function SectionHeading({ kicker, title, note }) {
  return (
    <div className="mb-[30px]">
      <Reveal className="flex flex-wrap items-baseline justify-between gap-5 pb-2.5">
        <div>
          <span className="rv-fade label text-xs tracking-[0.18em]">{kicker}</span>
          <h2 className="mt-1.5 font-display text-[clamp(30px,4vw,46px)] leading-[1.02] tracking-[-0.015em]">
            {title.split(' ').map((word, i) => (
              <span key={i}>
                <span className="rv-word" style={{ '--i': i }}>{word}</span>{' '}
              </span>
            ))}
          </h2>
        </div>
        <span className="rv-fade max-w-full font-gothic text-xs font-semibold tracking-[0.12em] text-ink-soft uppercase">
          {note}
        </span>
      </Reveal>
      <Reveal effect="rule" className="h-1 bg-ink" />
    </div>
  )
}

// Turns **bold** markers from the content files into <strong>.
export const RichText = ({ children }) =>
  children.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

// SVG filter that gives rubber stamps their uneven ink edge.
export const RoughFilter = () => (
  <svg aria-hidden="true" width="0" height="0" className="absolute">
    <filter id="rough" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="turbulence" baseFrequency="0.035 0.06" numOctaves="2" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </svg>
)
