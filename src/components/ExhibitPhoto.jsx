// A taped-up photo print with a caption strip. Hovering a parent .group stamps it "Confirmed".
export default function ExhibitPhoto({ image, alt, label, caption, frameClass, transitionName, detail = false }) {
  const Caption = detail ? 'figcaption' : 'div'
  return (
    <div
      className="relative border border-ink/25 bg-paper-bright p-2 pb-0 shadow-[0_2px_14px_rgba(22,20,15,0.14)]"
      style={{ viewTransitionName: transitionName }}
    >
      <span aria-hidden="true" className="absolute -top-2 left-1/2 z-[1] h-4 w-16 -translate-x-1/2 -rotate-2 border border-ink/10 bg-paper-deep/75" />
      <div className={`relative overflow-hidden border border-ink/40 bg-paper ${frameClass}`}>
        <img
          src={image}
          alt={alt}
          loading={detail ? 'eager' : 'lazy'}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-top mix-blend-multiply contrast-[1.04] grayscale ${detail ? '' : 'transition-transform duration-500 ease-out group-focus-within:scale-[1.03] group-hover:scale-[1.03]'}`}
        />
        {!detail && (
          <>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(166,56,44,0.5)_0.7px,transparent_0.8px)] bg-[length:4px_4px] opacity-0 mix-blend-multiply transition-opacity duration-300 group-focus-within:opacity-60 group-hover:opacity-60" />
            <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 scale-150 rotate-[8deg] border-[3px] border-stamp bg-paper-bright/85 px-2.5 py-1 font-gothic text-[11px] font-black tracking-[0.18em] text-stamp uppercase opacity-0 transition-all duration-200 ease-out [filter:url(#rough)] group-focus-within:scale-100 group-focus-within:-rotate-[8deg] group-focus-within:opacity-100 group-hover:scale-100 group-hover:-rotate-[8deg] group-hover:opacity-100">
              Confirmed
            </span>
          </>
        )}
      </div>
      <Caption className={`flex items-center justify-between gap-3 px-1 py-1.5 font-mono tracking-[0.02em] text-ink-soft ${detail ? 'text-[12px]' : 'text-[11px]'}`}>
        <span className="relative shrink-0 font-bold text-ink uppercase">
          {label}
          {!detail && (
            <svg aria-hidden="true" viewBox="0 0 120 44" preserveAspectRatio="none" className="pointer-events-none absolute -top-1.5 -left-2 h-[calc(100%+12px)] w-[calc(100%+20px)]">
              <path className="rv-sketch" pathLength="1" d="M10 24C8 10 44 4 76 7c28 3 40 11 36 21-4 10-42 14-72 11-24-2-32-9-28-19" fill="none" stroke="#a6382c" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
            </svg>
          )}
        </span>
        <span className="truncate">{caption}</span>
      </Caption>
    </div>
  )
}
