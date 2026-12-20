'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { gateway } from '@/data/site'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'
import { PillButton } from './ui/pill-button'
import { SplitHeadline } from './ui/split-headline'

export function Gateway() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return
      const mm = gsap.matchMedia()
      mm.add(`not all and ${MEDIA.reduce}`, () => {
        gsap.fromTo(
          '[data-gw-frame]',
          { clipPath: 'inset(18% 22% 18% 22% round 2.75rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 2.75rem)',
            ease: 'power2.out',
            scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 20%', scrub: MOTION.scrub },
          },
        )
        gsap.fromTo(
          '[data-gw-img]',
          { scale: 1.35 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: MOTION.scrub } },
        )
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} aria-labelledby="gw-title" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div data-gw-frame className="relative aspect-[4/5] overflow-hidden rounded-panel shadow-float md:aspect-[5/4] lg:aspect-[4/5]">
          <div data-gw-img className="absolute inset-0 will-change-transform">
            <Image src={gateway.src} alt={gateway.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
          <span className="glass absolute bottom-5 left-5 rounded-full px-4 py-2 text-sm font-semibold">
            Ines Duarte · painter, Lisbon
          </span>
        </div>
        <div className="flex flex-col items-start gap-6">
          <span className="rounded-full bg-zest px-4 py-2 text-sm font-semibold">Community</span>
          <SplitHeadline id="gw-title" lines={gateway.lines} className="text-[clamp(2.5rem,6vw,5.5rem)]" />
          <p className="max-w-md text-pretty text-lg leading-relaxed text-ink-muted">{gateway.body}</p>
          <PillButton href={gateway.cta.href} variant="tangerine">
            {gateway.cta.label}
          </PillButton>
        </div>
      </div>
    </section>
  )
}
