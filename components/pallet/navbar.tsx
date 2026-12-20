'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navCta, navLinks } from '@/data/site'
import { gsap, MEDIA, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { Logo } from './ui/logo'
import { PillButton } from './ui/pill-button'

export function Navbar() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const openRef = useRef(open)
  openRef.current = open

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const show = (visible: boolean) =>
        gsap.to(el, { yPercent: visible ? 0 : -170, duration: 0.55, ease: 'power3.out', overwrite: true })

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          if (openRef.current) return show(true)
          show(!(self.direction === 1 && self.scroll() > 160))
        },
      })

      const mm = gsap.matchMedia()
      mm.add(`not all and ${MEDIA.reduce}`, () => {
        gsap.from(el, { yPercent: -170, duration: 1.1, ease: 'expo.out', delay: 0.15 })
      })

      const onFocus = () => show(true)
      el.addEventListener('focusin', onFocus)
      return () => el.removeEventListener('focusin', onFocus)
    },
    { scope: ref },
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header ref={ref} className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5">
      <div className="flex w-full max-w-4xl flex-col gap-2">
        <nav
          aria-label="Primary"
          className="glass flex items-center justify-between gap-4 rounded-full py-2 pl-4 pr-2 shadow-float md:pl-5"
        >
          <a href="#hero" aria-label="Pallet Base home" className="rounded-full">
            <Logo />
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-paper hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <PillButton href={navCta.href} variant="ink" size="sm" className="hidden sm:inline-flex">
              {navCta.label}
            </PillButton>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full bg-ink text-paper md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          hidden={!open}
          className={cn('glass rounded-3xl p-3 shadow-float md:hidden', open && 'animate-in fade-in slide-in-from-top-2')}
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-lg font-semibold text-ink hover:bg-paper"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <PillButton href={navCta.href} variant="zest" className="mt-2 w-full justify-between" onClick={() => setOpen(false)}>
            {navCta.label}
          </PillButton>
        </div>
      </div>
    </header>
  )
}
