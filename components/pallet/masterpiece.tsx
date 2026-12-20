'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { masterpiece } from '@/data/site'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'
import { SplitHeadline } from './ui/split-headline'

export function Masterpiece() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return
      const mm = gsap.matchMedia()
      mm.add({ desktop: MEDIA.desktop, reduce: MEDIA.reduce }, (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }
        if (reduce) return
        const track = section.querySelector<HTMLElement>('[data-mp-track]')!
        const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-mp-card]'))

        if (desktop) {
          const distance = () => track.scrollWidth - window.innerWidth + 80
          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: MOTION.scrub,
              invalidateOnRefresh: true,
            },
          })
          // each card straightens and grows as it passes through the centre of the screen
          cards.forEach((card, i) => {
            gsap.fromTo(
              card,
              { rotation: i % 2 ? 6 : -6, scale: 0.86 },
              {
                rotation: 0,
                scale: 1,
                ease: 'sine.inOut',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: tween,
                  start: 'left 95%',
                  end: 'center 55%',
                  scrub: true,
                },
              },
            )
          })
        } else {
          cards.forEach((card, i) =>
            gsap.from(card, {
              rotation: i % 2 ? 5 : -5,
              y: 60,
              opacity: 0,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 60%', scrub: MOTION.scrub },
            }),
          )
        }
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      aria-labelledby="mp-title"
      className="relative flex min-h-[100svh] flex-col justify-center gap-12 overflow-hidden bg-ink py-24 text-paper [--ghost-color:var(--paper)]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-5 px-5 md:px-10 lg:flex-row lg:items-end">
        <SplitHeadline id="mp-title" lines={masterpiece.lines} className="text-[clamp(2.5rem,6vw,5.5rem)]" />
        <p className="max-w-xs text-pretty leading-relaxed text-paper/70 lg:pb-3">{masterpiece.body}</p>
      </div>

      <ul
        data-mp-track
        className="flex flex-col gap-6 px-5 will-change-transform md:px-10 lg:w-max lg:flex-row lg:items-center lg:gap-8 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
      >
        {masterpiece.cards.map((card, i) => (
          <li
            key={card.title}
            data-mp-card
            className="flex w-full flex-col gap-4 rounded-card bg-paper p-3 text-ink shadow-float will-change-transform lg:w-[min(30rem,38vw)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
              <Image src={card.src} alt={`${card.title} by ${card.artist}`} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
            </div>
            <div className="flex items-center justify-between gap-3 px-2 pb-2">
              <div>
                <h3 className="text-lg font-bold tracking-tight">{card.title}</h3>
                <p className="text-sm text-ink-muted">{card.artist}</p>
              </div>
              <span className="rounded-full bg-ice px-3 py-1 text-xs font-semibold">
                {String(i + 1).padStart(2, '0')} / {String(masterpiece.cards.length).padStart(2, '0')}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
