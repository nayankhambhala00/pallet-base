'use client'

import { useState, type FormEvent } from 'react'
import { brand, footer } from '@/data/site'
import { Logo } from './ui/logo'
import { PillButton } from './ui/pill-button'
import { Parallax } from './ui/parallax'

export function Footer() {
  const [status, setStatus] = useState<'idle' | 'done'>('idle')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!e.currentTarget.checkValidity()) return
    setStatus('done')
    e.currentTarget.reset()
  }

  return (
    <footer id="footer" className="px-3 pb-3 md:px-5 md:pb-5">
      <div className="overflow-hidden rounded-panel bg-ink text-paper">
        <div className="grid gap-12 px-6 pb-10 pt-14 md:px-12 md:pt-20 lg:grid-cols-[1.3fr_2fr]">
          <div className="flex flex-col gap-6">
            <Logo className="text-paper" />
            <p className="max-w-sm leading-relaxed text-paper/70">{footer.blurb}</p>
            <form onSubmit={onSubmit} className="flex max-w-md flex-col gap-3" noValidate={false}>
              <label htmlFor="newsletter" className="text-sm font-semibold">
                {footer.newsletter.label}
              </label>
              <div className="flex flex-col gap-2 rounded-[1.75rem] bg-paper/10 p-1.5 sm:flex-row sm:items-center sm:rounded-full">
                <input
                  id="newsletter"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={footer.newsletter.placeholder}
                  className="min-w-0 flex-1 rounded-full bg-transparent px-4 py-3 text-paper placeholder:text-paper/50 focus-visible:outline-zest"
                />
                <PillButton type="submit" variant="zest" size="sm" className="justify-between">
                  {footer.newsletter.cta}
                </PillButton>
              </div>
              <p role="status" className="min-h-5 text-sm text-zest">
                {status === 'done' ? 'Thanks! You are on the list.' : ''}
              </p>
            </form>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footer.columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h2 className="text-sm font-semibold text-paper/50">{col.title}</h2>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#hero" className="font-medium text-paper/85 transition-colors hover:text-zest">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <Parallax distance={-60} className="px-4 md:px-10">
          <p aria-hidden="true" className="display select-none whitespace-nowrap text-center text-[clamp(3.5rem,15vw,15rem)] text-zest">
            {brand.name}
          </p>
        </Parallax>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-paper/10 px-6 py-6 md:flex-row md:px-12">
          <p className="text-sm text-paper/60">{footer.copyright}</p>
          <ul className="flex items-center gap-2">
            {footer.socials.map((s) => (
              <li key={s.label}>
                <a
                  href="#hero"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full bg-paper/10 text-xs font-bold transition-colors hover:bg-zest hover:text-ink"
                >
                  {s.short}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
