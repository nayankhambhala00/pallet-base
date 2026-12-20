'use client'

import { Sparkle } from 'lucide-react'
import { useRef } from 'react'
import { marqueeItems, marqueeItemsAlt } from '@/data/site'
import { gsap, MEDIA, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

function Row({ items, className, dataKey }: { items: string[]; className: string; dataKey: string }) {
  const group = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 md:gap-12">
          <span className="display whitespace-nowrap text-[clamp(2.25rem,6vw,5.5rem)]">{item}</span>
          <Sparkle aria-hidden="true" className="size-7 shrink-0 md:size-10" strokeWidth={2.4} />
        </li>
      ))}
    </ul>
  )
  return (
    <div className={cn('flex overflow-hidden py-4 md:py-6', className)}>
      <div data-track={dataKey} className="flex w-max will-change-transform">
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}

export function Marquee() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return
      const mm = gsap.matchMedia()
      mm.add(`not all and ${MEDIA.reduce}`, () => {
        const make = (key: string, dir: 1 | -1) => {
          const track = section.querySelector(`[data-track="${key}"]`)
          return gsap.fromTo(
            track,
            { xPercent: dir === 1 ? 0 : -50 },
            { xPercent: dir === 1 ? -50 : 0, duration: 28, ease: 'none', repeat: -1 },
          )
        }
        const a = make('a', 1)
        const b = make('b', -1)

        // scroll velocity briefly speeds the loops up, then they settle back
        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 4)
            gsap.to([a, b], { timeScale: boost, duration: 0.2, overwrite: true })
            gsap.to([a, b], { timeScale: 1, duration: 1.2, delay: 0.2, ease: 'power2.out', overwrite: false })
          },
        })
        return () => st.kill()
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} aria-label="What you can do on Pallet Base" className="flex flex-col overflow-hidden py-10">
      <Row items={marqueeItems} dataKey="a" className="-rotate-2 bg-zest text-ink" />
      <Row items={marqueeItemsAlt} dataKey="b" className="rotate-1 bg-ink text-paper" />
    </section>
  )
}
