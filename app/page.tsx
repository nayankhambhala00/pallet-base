import { CommunitySplit } from '@/components/pallet/community-split'
import { Footer } from '@/components/pallet/footer'
import { Gateway } from '@/components/pallet/gateway'
import { Hero } from '@/components/pallet/hero'
import { Marketplace } from '@/components/pallet/marketplace'
import { Marquee } from '@/components/pallet/marquee'
import { Masterpiece } from '@/components/pallet/masterpiece'
import { Membership } from '@/components/pallet/membership'
import { Navbar } from '@/components/pallet/navbar'
import { Showcase } from '@/components/pallet/showcase'
import { SmoothScroll } from '@/components/pallet/smooth-scroll'
import { StorySection } from '@/components/pallet/story-section'
import { Trusted } from '@/components/pallet/trusted'

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <StorySection />
        <Marketplace />
        <Membership />
        <Marquee />
        <CommunitySplit />
        <Masterpiece />
        <Showcase />
        <Gateway />
        <Trusted />
      </main>
      <Footer />
    </>
  )
}
