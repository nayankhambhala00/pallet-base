'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'

type ParallaxProps = {
  children: ReactNode
  className?: string
  /** pixels travelled across the full scroll range; negative moves up */
  distance?: number
}

/** Scroll-scrubbed vertical drift for layered depth. Disabled on reduced motion. */
export function Parallax({ children, className, distance = -80 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add({ desktop: MEDIA.desktop, reduce: MEDIA.reduce }, (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }
        if (reduce) return
        const d = desktop ? distance : distance * 0.5
        gsap.fromTo(
          el,
          { y: -d / 2 },
          {
            y: d / 2,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: MOTION.scrub },
          },
        )
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
