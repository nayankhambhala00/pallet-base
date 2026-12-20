'use client'

import { Check } from 'lucide-react'
import { useRef } from 'react'
import { membership } from '@/data/site'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { PillButton } from './ui/pill-button'
import { SplitHeadline } from './ui/split-headline'

export function Membership() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return
      const mm = gsap.matchMedia()
      mm.add({ desktop: MEDIA.desktop, reduce: MEDIA.reduce }, (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }
        if (reduce) return
        const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-plan]'))

        if (desktop) {
          // cards start stacked in the centre, then fan out to their tilted resting place
          const tl = gsap.timeline({
            scrollTrigger: { trigger: '[data-plans]', start: 'top 85%', end: 'top 25%', scrub: MOTION.scrub },
          })
          cards.forEach((card, i) => {
            const offset = (1 - i) * 100
            tl.from(card, { xPercent: offset, y: 120, rotation: 0, opacity: 0.4, scale: 0.9, ease: 'power3.out' }, 0)
          })
        } else {
          cards.forEach((card) =>
            gsap.from(card, {
              y: 80,
              rotation: 0,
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
    <section ref={ref} id="membership" aria-labelledby="membership-title" className="overflow-hidden px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 text-center">
        <div className="flex flex-col items-center gap-5">
          <SplitHeadline id="membership-title" lines={membership.lines} className="text-[clamp(2.5rem,6vw,5.5rem)]" />
          <p className="max-w-lg text-pretty leading-relaxed text-ink-muted">{membership.body}</p>
        </div>

        <ul data-plans className="grid w-full max-w-6xl gap-6 lg:grid-cols-3 lg:gap-4">
          {membership.plans.map((plan) => (
            <li
              key={plan.name}
              data-plan
              style={{ rotate: `${plan.tilt}deg` }}
              className={cn(
                'relative flex flex-col gap-6 rounded-panel p-7 text-left shadow-float will-change-transform max-lg:!rotate-0 md:p-9',
                plan.popular ? 'z-10 bg-ink text-paper lg:-translate-y-6' : 'bg-paper text-ink',
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-bold tracking-tight">{plan.name}</h3>
                {plan.popular && (
                  <span className="rounded-full bg-zest px-3 py-1 text-xs font-semibold text-ink">Most popular</span>
                )}
              </div>
              <p className="flex items-end gap-1">
                <span className="display text-6xl md:text-7xl">${plan.price}</span>
                <span className={cn('pb-2 text-sm', plan.popular ? 'text-paper/70' : 'text-ink-muted')}>/ month</span>
              </p>
              <p className={cn('text-sm leading-relaxed', plan.popular ? 'text-paper/75' : 'text-ink-muted')}>{plan.blurb}</p>
              <ul className="flex flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'grid size-6 shrink-0 place-items-center rounded-full',
                        plan.popular ? 'bg-zest text-ink' : 'bg-ice text-ink',
                      )}
                    >
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <PillButton
                href="#footer"
                variant={plan.popular ? 'zest' : 'ink'}
                className="mt-auto w-full justify-between"
              >
                {plan.cta}
              </PillButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
