import { trusted } from '@/data/site'
import { Reveal } from './ui/reveal'

type Shape = (typeof trusted.logos)[number]['shape']

function Glyph({ shape }: { shape: Shape }) {
  const common = 'fill-current'
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
      {shape === 'circle' && <circle cx="12" cy="12" r="9" className={common} />}
      {shape === 'square' && <rect x="4" y="4" width="16" height="16" rx="4" className={common} />}
      {shape === 'triangle' && <path d="M12 3l9 17H3z" className={common} />}
      {shape === 'ring' && <circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" strokeWidth="3.5" />}
      {shape === 'diamond' && <path d="M12 2l10 10-10 10L2 12z" className={common} />}
      {shape === 'bars' && (
        <g className={common}>
          <rect x="3" y="4" width="4" height="16" rx="2" />
          <rect x="10" y="8" width="4" height="12" rx="2" />
          <rect x="17" y="12" width="4" height="8" rx="2" />
        </g>
      )}
    </svg>
  )
}

export function Trusted() {
  return (
    <section aria-labelledby="trusted-title" className="px-5 py-16 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8">
        <h2 id="trusted-title" className="text-center text-sm font-semibold uppercase tracking-widest text-ink-muted">
          {trusted.title}
        </h2>
        <Reveal as="ul" className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14">
          {trusted.logos.map((logo) => (
            <li key={logo.name} className="flex items-center gap-2 text-xl font-bold tracking-tight text-ink/70 transition-colors hover:text-ink">
              <Glyph shape={logo.shape} />
              {logo.name}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
