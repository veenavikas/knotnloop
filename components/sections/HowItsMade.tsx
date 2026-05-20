import Image from 'next/image'
import ScrollReveal from '@/components/ui/ScrollReveal'

const steps = [
  {
    number: '01',
    title: 'Hand-Picked Materials',
    body: 'We source only natural, undyed cotton and jute from trusted Indian suppliers. No synthetics, no shortcuts — just pure, eco-friendly fibers that feel as good as they look.',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80',
    alt: 'Natural cotton and jute threads for macramé',
  },
  {
    number: '02',
    title: 'Knotted With Patience',
    body: 'Each design is hand-knotted using traditional techniques passed down through generations. A single wall hanging can take 8–12 hours of focused, loving work.',
    image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=600&q=80',
    alt: 'Artisan hands knotting macramé rope',
  },
  {
    number: '03',
    title: 'Made to Order',
    body: "We don't mass produce. Your piece is crafted fresh when you order — ensuring every knot is tied with intention, and every fringe combed with care.",
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
    alt: 'Carefully packaging a finished macramé piece',
  },
]

export default function HowItsMade() {
  return (
    <section
      className="py-20 lg:py-28 bg-sand border-y border-linen/50"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-kavi-purple/10 bg-kavi-purple/5 text-kavi-purple font-medium mb-3">
            ✦ Our Process
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl text-espresso"
          >
            The <span className="text-kavi-gradient font-accent italic font-semibold">Art</span> Behind Every Piece
          </h2>
        </ScrollReveal>

        {/* Steps */}
        <div className="flex flex-col gap-20">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                i % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image — alternating sides */}
              <ScrollReveal direction={i % 2 === 0 ? 'left' : 'right'} delay={0}>
                <div
                  className={`relative rounded-card overflow-hidden shadow-hover border border-linen/30 ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                  style={{ aspectRatio: '4/3' }}
                >
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Fallback gradient when no image */}
                  <div className="absolute inset-0 img-placeholder -z-10" aria-hidden="true" />
                </div>
              </ScrollReveal>

              {/* Text */}
              <ScrollReveal
                direction={i % 2 === 0 ? 'right' : 'left'}
                delay={0.15}
                className={i % 2 === 1 ? 'lg:order-1' : ''}
              >
                <div>
                  <span
                    className="font-display text-8xl font-bold leading-none select-none text-kavi-gradient opacity-35"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>
                  <h3
                    className="font-display text-3xl mt-2 mb-4 text-espresso"
                  >
                    {step.title}
                  </h3>
                  <p
                    className="font-body text-base leading-relaxed text-clay"
                  >
                    {step.body}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
