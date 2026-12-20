'use client'

import { useRef } from 'react'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type SplitHeadlineProps = {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
  /** faint outlined echo that trails each line, then fades */
  ghost?: boolean
  /** play on mount instead of on scroll */
  playOnLoad?: boolean
  delay?: number
}

/** Masked line-by-line reveal with an optional ghost-overlap echo. */
export function SplitHeadline({
  lines,
  as = 'h2',
  id,
  className,
  ghost = true,
  playOnLoad = false,
  delay = 0,
}: SplitHeadlineProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const Tag = as as 'h2'

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add(`not all and ${MEDIA.reduce}`, () => {
        const inners = el.querySelectorAll('[data-line]')
        const ghosts = el.querySelectorAll('[data-ghost]')
        const tl = gsap.timeline({
          delay,
          scrollTrigger: playOnLoad
            ? undefined
            : { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        })
        tl.from(inners, {
          yPercent: 110,
          duration: MOTION.revealDuration,
          ease: MOTION.revealEase,
          stagger: 0.12,
        })
        if (ghosts.length) {
          tl.fromTo(
            ghosts,
            { yPercent: 125, x: 0, opacity: 0.6 },
            { yPercent: -12, x: 6, duration: 1.3, ease: 'power4.out', stagger: 0.12 },
            0.14,
          ).to(ghosts, { opacity: 0, duration: 0.9, ease: 'power2.out', stagger: 0.08 }, 0.8)
        }
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} id={id} aria-label={lines.join(' ')} className={cn('display text-balance', className)}>
      {lines.map((line, i) => (
        <span key={i} aria-hidden="true" className="relative block overflow-hidden pb-[0.08em]">
          <span data-line className="block will-change-transform">
            {line}
          </span>
          {ghost && (
            <span
              data-ghost
              className="ghost-line pointer-events-none absolute inset-x-0 top-0 block opacity-0"
            >
              {line}
            </span>
          )}
        </span>
      ))}
    </Tag>
  )
}
