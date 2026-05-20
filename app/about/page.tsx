import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { MessageCircle, Leaf, Heart, Package } from 'lucide-react'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { WHATSAPP_GENERAL_URL } from '@/lib/whatsapp'

export const metadata: Metadata = {
  title: 'About — KnotLoop Studio | Handcrafted Macramé from Hyderabad',
  description:
    'Meet the maker behind KnotLoop Studio — a passionate macramé artist creating handcrafted fiber art from Hyderabad, India.',
}

const values = [
  {
    icon: Leaf,
    title: 'Natural Materials',
    body: 'Only undyed, eco-friendly cotton and jute — kind to your home and the planet.',
  },
  {
    icon: Package,
    title: 'Made to Order',
    body: 'We never mass produce. Every piece is freshly crafted when you place an order.',
  },
  {
    icon: Heart,
    title: 'With Love',
    body: "Every knot is tied with patience, care, and a deep love for the craft.",
  },
]

const processImages = [
  { src: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80', alt: 'Natural materials used in macramé' },
  { src: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=600&q=80', alt: 'Hand-knotting process up close' },
  { src: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', alt: 'Careful packaging of finished pieces' },
]

export default function AboutPage() {
  const customURL = `https://wa.me/919999999999?text=${encodeURIComponent(
    "Hi! 👋 I'd love to learn more about KnotLoop Studio and your work."
  )}`

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-32 pb-0 overflow-hidden bg-sand"
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            {/* Text */}
            <div className="pb-16">
              <ScrollReveal>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-kavi-purple/10 bg-kavi-purple/5 text-kavi-purple font-medium mb-4">
                  ✦ The Maker
                </span>
                <h1 className="font-display text-5xl lg:text-6xl mb-6 leading-[1.1] tracking-tight text-espresso">
                  Hi, I&apos;m the heart
                  <br />
                  <span className="text-kavi-gradient font-accent italic font-semibold">behind every knot.</span>
                </h1>
                <p className="font-body text-base leading-relaxed max-w-md text-clay">
                  KnotLoop Studio was born from a simple belief — that handcrafted things carry
                  a soul that mass-produced pieces never can. Based in Hyderabad, I create
                  macramé wall art, plant hangers, and home décor with natural fibers and
                  traditional knotting techniques.
                </p>
              </ScrollReveal>
            </div>

            {/* Founder Photo */}
            <ScrollReveal direction="right" className="relative">
              <div
                className="relative rounded-t-card overflow-hidden shadow-hover border border-linen/50 bg-cream"
                style={{ aspectRatio: '3/4' }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80"
                  alt="KnotLoop Studio founder crafting macramé in her studio"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Fallback gradient when no image */}
                <div className="absolute inset-0 img-placeholder -z-10" aria-hidden="true" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Glow behind story */}
        <div className="absolute top-1/4 right-[-10%] w-[350px] h-[350px] rounded-full pointer-events-none bg-kavi-glow blur-3xl opacity-50" aria-hidden="true" />

        <div className="max-w-2xl mx-auto px-5 text-center relative z-10">
          <ScrollReveal>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-kavi-purple/10 bg-kavi-purple/5 text-kavi-purple font-medium mb-4">
              ✦ Our Story
            </span>
            <h2 className="font-display text-4xl mb-8 text-espresso">
              From a Single Knot to <span className="text-kavi-gradient font-accent italic font-semibold">200+ Homes</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="font-body text-base leading-loose space-y-5 text-bark">
              <p>
                It started in 2021, during the quiet of lockdowns, with a single ball of cotton
                rope and a YouTube video. What began as a way to pass time quickly became an
                obsession — and then a calling.
              </p>
              <p>
                I taught myself traditional macramé knots, experimenting with patterns late into
                the night. Friends started asking to buy pieces off my walls. Neighbours wanted
                custom orders. And KnotLoop Studio was born.
              </p>
              <p>
                Today, I work from my studio in Hyderabad, hand-knotting each piece with the
                same care and attention I gave that very first wall hanging. No assistants, no
                machines, no batch production — just me, the rope, and time.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-sand border-y border-linen/50">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-display text-4xl text-espresso">
              What We <span className="text-kavi-gradient font-accent italic font-semibold">Stand For</span>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <div className="text-center p-8 bg-white border border-linen/50 rounded-card shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 border border-kavi-purple/20 bg-kavi-purple/5 text-kavi-purple shadow-sm">
                    <v.icon size={24} />
                  </div>
                  <h3 className="font-display text-xl mb-3 text-espresso">
                    {v.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-clay">
                    {v.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process Photos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScrollReveal className="text-center mb-10">
            <h2 className="font-display text-4xl text-espresso">
              A Peek into the <span className="text-kavi-gradient font-accent italic font-semibold">Studio</span>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {processImages.map((img, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div
                  className="relative rounded-card overflow-hidden border border-linen/30 shadow-sm"
                  style={{ aspectRatio: '1' }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  {/* Fallback gradient when no image */}
                  <div className="absolute inset-0 img-placeholder -z-10" aria-hidden="true" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 text-center overflow-hidden bg-cream border-t border-linen">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none bg-kavi-glow blur-3xl opacity-50" aria-hidden="true" />

        <ScrollReveal className="relative z-10">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-kavi-purple/10 bg-kavi-purple/5 text-kavi-purple font-medium mb-4">
            ✦ Let&apos;s Create Together
          </span>
          <h2 className="font-display text-4xl lg:text-5xl mb-6 text-espresso">
            Let&apos;s make something <br className="hidden sm:inline" />
            <span className="text-kavi-gradient font-accent italic font-semibold">beautiful together.</span>
          </h2>
          <a
            href={customURL}
            target="_blank"
            rel="noopener noreferrer"
            id="about-cta-btn"
            className="inline-flex items-center gap-2 font-body font-semibold text-base px-9 py-4 rounded-full transition-all duration-200 hover:scale-105 bg-kavi-gradient text-white hover:shadow-[0_8px_30px_rgba(165,84,239,0.3)]"
          >
            <MessageCircle size={18} />
            WhatsApp Us
          </a>
        </ScrollReveal>
      </section>
    </>
  )
}
