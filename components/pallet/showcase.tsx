'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { showcase } from '@/data/site'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'
import { PillButton } from './ui/pill-button'
import { SplitHeadline } from './ui/split-headline'

export function Showcase() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return
      const mm = gsap.matchMedia()
      mm.add(
        { desktop: MEDIA.desktop, reduce: MEDIA.reduce, finePointer: MEDIA.finePointer },
        (ctx) => {
          const { desktop, reduce, finePointer } = ctx.conditions as {
            desktop: boolean
            reduce: boolean
            finePointer: boolean
          }
          if (reduce) return
          const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-sc-card]'))

          // cards start gathered in the centre and scatter outward as the section scrolls in
          const tl = gsap.timeline({
            scrollTrigger: { trigger: section, start: 'top 80%', end: 'center 50%', scrub: MOTION.scrub },
          })
          cards.forEach((card) => {
            tl.from(card, { left: '50%', top: '50%', rotation: 0, scale: 0.4, opacity: 0, ease: 'power3.out' }, 0)
          })

          if (!desktop || !finePointer) return
          const movers = cards.map((card) => {
            const depth = Number(card.dataset.depth)
            return {
              x: gsap.quickTo(card.querySelector('[data-sc-inner]'), 'x', { duration: 0.8, ease: 'power3.out' }),
              y: gsap.quickTo(card.querySelector('[data-sc-inner]'), 'y', { duration: 0.8, ease: 'power3.out' }),
              depth,
            }
          })
          const onMove = (e: PointerEvent) => {
            const r = section.getBoundingClientRect()
            const nx = (e.clientX - r.left) / r.width - 0.5
            const ny = (e.clientY - r.top) / r.height - 0.5
            movers.forEach((m) => {
              m.x(nx * 60 * m.depth)
              m.y(ny * 60 * m.depth)
            })
          }
          section.addEventListener('pointermove', onMove)
          return () => section.removeEventListener('pointermove', onMove)
        },
      )
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      id="showcase"
      aria-labelledby="showcase-title"
      className="relative flex min-h-[110svh] items-center justify-center overflow-hidden px-5 py-28"
    >
      <ul aria-hidden="true" className="absolute inset-0">
        {showcase.cards.map((card, i) => (
          <li
            key={i}
            data-sc-card
            data-depth={card.d}
            className="absolute w-[clamp(7rem,17vw,15rem)] -translate-x-1/2 -translate-y-1/2 will-change-transform max-md:[&:nth-child(n+5)]:hidden"
            style={{ left: `${50 + card.x}%`, top: `${50 + card.y}%`, rotate: `${card.r}deg`, scale: card.s }}
          >
            <div data-sc-inner className="relative aspect-[4/5] overflow-hidden rounded-card border-4 border-paper shadow-float">
              <Image src={card.src} alt="" fill sizes="240px" className="object-cover" />
            </div>
          </li>
        ))}
      </ul>

      <div className="glass relative z-10 flex max-w-3xl flex-col items-center gap-6 rounded-panel px-6 py-10 text-center shadow-float md:px-12 md:py-14">
        <SplitHeadline id="showcase-title" lines={showcase.lines} className="text-[clamp(2.25rem,5.4vw,4.75rem)]" />
        <p className="max-w-md text-pretty leading-relaxed text-ink-muted">{showcase.body}</p>
        <PillButton href={showcase.cta.href} variant="ink">
          {showcase.cta.label}
        </PillButton>
      </div>
    </section>
  )
}
