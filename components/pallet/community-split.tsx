'use client'

import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import { images, split } from '@/data/site'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'

export function CommunitySplit() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return
      const mm = gsap.matchMedia()
      mm.add({ desktop: MEDIA.desktop, reduce: MEDIA.reduce }, (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }
        if (reduce) return
        const panels = section.querySelectorAll<HTMLElement>('[data-split-panel]')
        panels.forEach((panel, i) => {
          gsap.from(panel, {
            x: desktop ? (i === 0 ? -120 : 120) : 0,
            y: desktop ? 0 : 60,
            opacity: 0,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 35%', scrub: MOTION.scrub },
          })
        })
        gsap.fromTo(
          '[data-split-img]',
          { scale: 1.2 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: MOTION.scrub } },
        )
        gsap.from('[data-chip]', {
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'back.out(2)',
          scrollTrigger: { trigger: section, start: 'top 60%', toggleActions: 'play none none reverse' },
        })
      })
    },
    { scope: ref },
  )

  const archiveThumbs = [images.art1, images.art2, images.art3, images.art4, images.people, images.artist]

  return (
    <section ref={ref} id="community" aria-label={split.title} className="overflow-hidden px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
        <article
          data-split-panel
          className="relative flex min-h-[520px] flex-col justify-end overflow-hidden rounded-panel p-6 text-paper shadow-float md:min-h-[620px] md:p-10"
        >
          <div data-split-img className="absolute inset-0 -z-10">
            <Image src={split.people.src} alt={split.people.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
          <ul className="absolute left-6 top-6 flex flex-wrap gap-2 md:left-10 md:top-10">
            {split.people.chips.map((chip, i) => (
              <li
                key={chip}
                data-chip
                className={i === 2 ? 'rounded-full bg-zest px-4 py-2 text-sm font-semibold text-ink' : 'glass rounded-full px-4 py-2 text-sm font-semibold text-ink'}
              >
                {chip}
              </li>
            ))}
          </ul>
          <h3 className="display text-[clamp(2.25rem,4.5vw,4rem)]">{split.people.title}</h3>
          <p className="mt-3 max-w-sm leading-relaxed text-paper/85">{split.people.text}</p>
        </article>

        <article
          data-split-panel
          className="flex min-h-[520px] flex-col justify-between gap-8 rounded-panel bg-tangerine p-6 text-ink shadow-float md:min-h-[620px] md:p-10"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full bg-paper px-4 py-2 text-sm font-semibold">{split.archive.stat}</span>
            <a
              href={split.archive.href}
              aria-label="Browse the archive"
              className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform duration-300 hover:rotate-45 hover:scale-105"
            >
              <ArrowUpRight className="size-6" />
            </a>
          </div>
          <ul aria-hidden="true" className="grid grid-cols-3 gap-3">
            {archiveThumbs.map((src, i) => (
              <li
                key={i}
                className="relative aspect-square overflow-hidden rounded-2xl shadow-card"
                style={{ rotate: `${(i % 2 ? 1 : -1) * (2 + (i % 3))}deg` }}
              >
                <Image src={src} alt="" fill sizes="160px" className="object-cover" />
              </li>
            ))}
          </ul>
          <div>
            <h3 className="display text-[clamp(2.25rem,4.5vw,4rem)]">{split.archive.title}</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-ink/80">{split.archive.text}</p>
          </div>
        </article>
      </div>
    </section>
  )
}
