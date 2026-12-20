'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { story } from '@/data/site'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'
import { SplitHeadline } from './ui/split-headline'

export function StorySection() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return
      const mm = gsap.matchMedia()
      mm.add({ desktop: MEDIA.desktop, reduce: MEDIA.reduce }, (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }
        if (reduce) return
        const grid = section.querySelector('[data-story-grid]')
        const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-story-card]'))

        const fromVars = (i: number) => {
          const side = i % 2 === 0 ? -1 : 1
          return { x: side * (desktop ? 200 : 70), rotation: side * 9, scale: 0.84, opacity: 0 }
        }

        if (desktop) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: grid, start: 'top 92%', end: 'top 30%', scrub: MOTION.scrub },
          })
          cards.forEach((card, i) => tl.from(card, { ...fromVars(i), ease: 'power3.out', duration: 1 }, i * 0.18))
        } else {
          cards.forEach((card, i) =>
            gsap.from(card, {
              ...fromVars(i),
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 55%', scrub: MOTION.scrub },
            }),
          )
        }
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="story" aria-labelledby="story-title" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SplitHeadline id="story-title" lines={story.lines} className="text-[clamp(2.5rem,6.5vw,6rem)]" />
          <p className="max-w-sm text-pretty leading-relaxed text-ink-muted lg:pb-3">{story.body}</p>
        </div>

        <div data-story-grid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {story.cards.map((card) => (
            <article
              key={card.title}
              data-story-card
              className="flex flex-col gap-5 rounded-card bg-mist p-3 shadow-card will-change-transform"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-blush px-3 py-1 text-xs font-semibold text-ink">
                  {card.tag}
                </span>
              </div>
              <div className="flex flex-col gap-2 px-2 pb-3">
                <h3 className="text-xl font-bold tracking-tight">{card.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
