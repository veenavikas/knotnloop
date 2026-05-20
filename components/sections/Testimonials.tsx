import { Star } from 'lucide-react'
import ScrollReveal from '@/components/ui/ScrollReveal'

const testimonials = [
  {
    id: 't1',
    quote:
      'This wall hanging transformed my living room! The craftsmanship is absolutely stunning. You can feel the love in every knot.',
    name: 'Priya S.',
    location: 'Bangalore',
    initials: 'PS',
  },
  {
    id: 't2',
    quote:
      'I ordered a custom piece for my sister\'s wedding and everyone at the venue wanted to know where it came from. Exceptional quality!',
    name: 'Meena R.',
    location: 'Mumbai',
    initials: 'MR',
  },
  {
    id: 't3',
    quote:
      'The plant hangers arrived so beautifully packaged. They\'re even more gorgeous in person. Already placing my second order!',
    name: 'Ayesha K.',
    location: 'Hyderabad',
    initials: 'AK',
  },
  {
    id: 't4',
    quote:
      'Fast shipping, excellent communication on WhatsApp, and the piece was exactly as described. 10/10 recommend KnotLoop!',
    name: 'Divya M.',
    location: 'Pune',
    initials: 'DM',
  },
  {
    id: 't5',
    quote:
      'I\'ve bought macramé online before but nothing compares to this quality. The natural cotton is so soft and the patterns are intricate.',
    name: 'Sonal T.',
    location: 'Chennai',
    initials: 'ST',
  },
  {
    id: 't6',
    quote:
      'Got the table runner for Diwali — it made our dining table look like a magazine shoot. My mother-in-law couldn\'t stop admiring it!',
    name: 'Kavita G.',
    location: 'Delhi',
    initials: 'KG',
  },
]

export default function Testimonials() {
  return (
    <section
      className="relative py-20 lg:py-28 overflow-hidden bg-white"
    >
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-[-15%] w-[450px] h-[450px] rounded-full pointer-events-none bg-kavi-glow-pink blur-3xl opacity-40" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-kavi-purple/10 bg-kavi-purple/5 text-kavi-purple font-medium mb-3">
            ✦ What Our Customers Say
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl text-espresso"
          >
            <span className="text-kavi-gradient font-accent italic font-semibold">Loved</span> by 200+ Homes
          </h2>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.08}>
              <div
                className="bg-white border border-linen/50 rounded-card shadow-sm hover:shadow-md transition-shadow duration-300 p-6 flex flex-col gap-4 h-full relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-0.5 text-kavi-coral">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} fill="currentColor" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote
                  className="font-body italic text-base leading-relaxed flex-1 text-bark"
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-linen/40">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-mono font-semibold text-sm shrink-0 border border-kavi-purple/20 bg-kavi-purple/5 text-kavi-purple shadow-sm"
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p
                      className="font-body font-medium text-sm text-espresso"
                    >
                      {t.name}
                    </p>
                    <p className="font-body text-xs text-clay">
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
