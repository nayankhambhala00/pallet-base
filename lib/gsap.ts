import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
  ScrollTrigger.config({ ignoreMobileResize: true })
}

/** Shared gsap.matchMedia() conditions. Every animated section branches on these. */
export const MEDIA = {
  desktop: '(min-width: 1024px)',
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  mobile: '(max-width: 767px)',
  reduce: '(prefers-reduced-motion: reduce)',
  finePointer: '(hover: hover) and (pointer: fine)',
} as const

export type MediaConditions = { [K in keyof typeof MEDIA]: boolean }

/** Central easing + timing knobs so the whole site can be re-tuned in one place. */
export const MOTION = {
  scrub: 0.8,
  revealEase: 'expo.out',
  revealDuration: 1.2,
} as const

export { gsap, ScrollTrigger, useGSAP }
