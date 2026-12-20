'use client'

import { Brush, Heart, Palette, Sparkle } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import { hero, heroTiles, type TileColor, type TileIcon } from '@/data/site'
import { gsap, MEDIA, MOTION, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { PillButton } from './ui/pill-button'
import { SplitHeadline } from './ui/split-headline'

const colorClass: Record<TileColor, string> = {
  zest: 'bg-zest text-ink',
  tangerine: 'bg-tangerine text-ink',
  blush: 'bg-blush text-ink',
  ice: 'bg-ice text-ink',
  ink: 'bg-ink text-zest',
}

const iconMap: Record<TileIcon, typeof Palette> = {
  palette: Palette,
  brush: Brush,
  sparkle: Sparkle,
  heart: Heart,
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return
      const mm = gsap.matchMedia()

      mm.add({ desktop: MEDIA.desktop, reduce: MEDIA.reduce }, (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean }
        if (reduce) return

        const tiles = Array.from(section.querySelectorAll<HTMLElement>('[data-tile]')).filter(
          (t) => t.offsetParent !== null,
        )

        gsap.from(
          tiles.map((t) => t.querySelector('[data-pop]')),
          { scale: 0, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: { each: 0.035, from: 'random' }, delay: 0.25 },
        )

        tiles.forEach((tile) => {
          const float = tile.querySelector('[data-float]')
          gsap.to(float, {
            y: gsap.utils.random(-16, 16),
            x: gsap.utils.random(-8, 8),
            rotation: gsap.utils.random(-6, 6),
            duration: gsap.utils.random(3, 6),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: gsap.utils.random(0, 1.5),
          })

          const depth = Number(tile.dataset.depth)
          const deep = depth === 3
          gsap.to(tile, {
            y: -depth * (desktop ? 120 : 50),
            scale: deep ? 0.55 : 1,
            opacity: deep ? 0 : 1,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: MOTION.scrub },
          })
        })

        gsap.from('[data-hero-fade]', {
          y: 24,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: 0.1,
          delay: 0.85,
        })

        gsap.to('[data-hero-content]', {
          y: desktop ? 140 : 60,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: MOTION.scrub },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-20 pt-32 [--u:clamp(1.8rem,3.5vw,3.9rem)]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {heroTiles.map((tile, i) => {
          const Icon = tile.icon ? iconMap[tile.icon] : null
          return (
            <div
              key={i}
              data-tile
              data-depth={tile.depth}
              className={cn('absolute will-change-transform', !tile.mobile && 'hidden md:block')}
              style={{
                left: `${tile.x}%`,
                top: `${tile.y}%`,
                width: `calc(var(--u) * ${tile.w})`,
                height: `calc(var(--u) * ${tile.h})`,
              }}
            >
              <div data-float className="size-full">
                <div
                  data-pop
                  className={cn(
                    'relative grid size-full place-items-center overflow-hidden rounded-2xl shadow-card md:rounded-[1.4rem]',
                    tile.color && colorClass[tile.color],
                  )}
                >
                  {tile.src && <Image src={tile.src} alt="" fill sizes="160px" className="object-cover" />}
                  {Icon && <Icon className="size-[45%] max-h-7 max-w-7" strokeWidth={2.2} />}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div data-hero-content className="relative z-10 flex max-w-5xl flex-col items-center gap-7 text-center">
        <p data-hero-fade className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-card">
          <span aria-hidden="true" className="size-2 rounded-full bg-blush" />
          {hero.eyebrow}
        </p>
        <SplitHeadline
          as="h1"
          id="hero-title"
          lines={hero.lines}
          playOnLoad
          delay={0.3}
          className="text-[clamp(3rem,9.2vw,8.75rem)]"
        />
        <p data-hero-fade className="max-w-xl text-pretty text-base leading-relaxed text-ink-muted md:text-lg">
          {hero.body}
        </p>
        <div data-hero-fade className="flex flex-wrap items-center justify-center gap-3">
          <PillButton href={hero.primary.href} variant="zest">
            {hero.primary.label}
          </PillButton>
          <PillButton href={hero.secondary.href} variant="glass">
            {hero.secondary.label}
          </PillButton>
        </div>
      </div>
    </section>
  )
}
