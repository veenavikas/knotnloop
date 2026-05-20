import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import FeaturedProducts from '@/components/sections/FeaturedProducts'
import HowItsMade from '@/components/sections/HowItsMade'
import Testimonials from '@/components/sections/Testimonials'
import InstagramFeed from '@/components/sections/InstagramFeed'
import CTA from '@/components/sections/CTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedProducts />
      <HowItsMade />
      <Testimonials />
      <InstagramFeed />
      <CTA />
    </>
  )
}
