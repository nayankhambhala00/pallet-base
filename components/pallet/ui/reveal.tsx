'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, MEDIA, useGSAP } from '@/lib/gsap'

type RevealProps = {
  children: ReactNode
  className?: string
  /** CSS selector for staggered children; defaults to direct children */
  selector?: string
  y?: number
  stagger?: number
  as?: 'div' | 'ul'
}

/** Fades and lifts children into place when they enter the viewport. */
export function Reveal({ children, className, selector, y = 32, stagger = 0.08, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const Tag = as as 'div'

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add(`not all and ${MEDIA.reduce}`, () => {
        const targets = selector ? el.querySelectorAll(selector) : el.children
        gsap.from(targets, {
          y,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          stagger,
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        })
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
