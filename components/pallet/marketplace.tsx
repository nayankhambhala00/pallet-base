'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { marketplace } from '@/data/site'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'
import { PillButton } from './ui/pill-button'
import { SplitHeadline } from './ui/split-headline'

const RADIUS = 28

export function Marketplace() {
  const ref = useRef<HTMLElement>(null)
  const { artworks, featuredIndex } = marketplace
  const featured = artworks[featuredIndex]

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return
      const mm = gsap.matchMedia()

      mm.add({ desktop: MEDIA.desktop, reduce: MEDIA.reduce }, (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }
        if (reduce) return

        const stage = section.querySelector<HTMLElement>('[data-stage]')!
        const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-market-card]'))
        const origin = cards[featuredIndex]
        const feature = section.querySelector<HTMLElement>('[data-feature]')!
        const featureImg = section.querySelector<HTMLElement>('[data-feature-img]')!
        const info = section.querySelectorAll('[data-feature-info] > *')

        // offset* ignores transforms, so values stay correct when refreshed mid-scroll
        const box = () => ({
          t: origin.offsetTop,
          l: origin.offsetLeft,
          w: origin.offsetWidth,
          h: origin.offsetHeight,
          W: stage.offsetWidth,
          H: stage.offsetHeight,
        })
        const startClip = () => {
          const b = box()
          return `inset(${b.t}px ${b.W - b.l - b.w}px ${b.H - b.t - b.h}px ${b.l}px round ${RADIUS}px)`
        }

        const tl = gsap.timeline({
          defaults: { ease: 'power3.inOut' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${window.innerHeight * (desktop ? 1.6 : 1.1)}`,
            pin: true,
            anticipatePin: 1,
            scrub: MOTION.scrub,
            invalidateOnRefresh: true,
          },
        })

        tl.fromTo(feature, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06, ease: 'none' }, 0)
          .fromTo(
            feature,
            { clipPath: startClip },
            { clipPath: `inset(0px 0px 0px 0px round ${RADIUS}px)`, duration: 1 },
            0.04,
          )
          .fromTo(
            featureImg,
            {
              x: () => {
                const b = box()
                return b.l + b.w / 2 - b.W / 2
              },
              y: () => {
                const b = box()
                return b.t + b.h / 2 - b.H / 2
              },
              scale: () => {
                const b = box()
                return Math.max(b.w / b.W, b.h / b.H)
              },
            },
            { x: 0, y: 0, scale: 1, duration: 1 },
            0.04,
          )

        cards.forEach((card, i) => {
          if (i === featuredIndex) return
          const dir = i < featuredIndex ? -1 : 1
          tl.to(card, { x: dir * (desktop ? 160 : 60), y: 40, scale: 0.88, opacity: 0, duration: 0.6, ease: 'power2.in' }, 0.02 + Math.abs(i - featuredIndex) * 0.04)
        })

        tl.fromTo(info, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.06, ease: 'power3.out' }, 0.86)
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      id="marketplace"
      aria-labelledby="market-title"
      className="relative flex min-h-[100svh] flex-col justify-center gap-8 bg-paper px-5 py-20 md:px-10"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 md:flex-row md:items-end">
        <SplitHeadline id="market-title" lines={marketplace.lines} className="text-[clamp(2.5rem,6.5vw,6rem)]" />
        <p className="max-w-xs text-pretty text-sm leading-relaxed text-ink-muted md:pb-3">{marketplace.hint}</p>
      </div>

      <div data-stage className="relative mx-auto h-[min(62svh,640px)] w-full max-w-7xl">
        <ul className="grid h-full grid-cols-2 gap-3 md:flex md:items-center md:gap-5">
          {artworks.map((art) => (
            <li
              key={art.title}
              data-market-card
              className="relative overflow-hidden rounded-card shadow-card will-change-transform md:h-[78%] md:flex-1"
            >
              <Image src={art.src} alt={`${art.title} by ${art.artist}`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              <div className="glass absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-2xl px-3 py-2 md:inset-x-3 md:bottom-3">
                <span className="truncate text-xs font-semibold md:text-sm">{art.title}</span>
                <span className="text-xs font-bold md:text-sm">{art.price}</span>
              </div>
            </li>
          ))}
        </ul>

        <article
          data-feature
          aria-labelledby="featured-title"
          className="absolute inset-0 overflow-hidden rounded-card bg-ink shadow-float will-change-[clip-path]"
        >
          <div data-feature-img className="absolute inset-0 will-change-transform">
            <Image src={featured.src} alt={`${featured.title} by ${featured.artist}`} fill sizes="100vw" className="object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/85 to-transparent" />
          <div
            data-feature-info
            className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 text-paper md:flex-row md:items-end md:justify-between md:p-10"
          >
            <div className="flex flex-col gap-2">
              <span className="w-fit rounded-full bg-tangerine px-3 py-1 text-xs font-semibold text-ink">Featured drop</span>
              <h3 id="featured-title" className="display text-[clamp(2rem,4.5vw,4rem)]">
                {featured.title}
              </h3>
              <p className="text-sm text-paper/80 md:text-base">
                {featured.artist} · {featured.medium}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold tracking-tight md:text-4xl">{featured.price}</span>
              <PillButton href="#membership" variant="zest">
                Buy now
              </PillButton>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
