import ScrollReveal from '@/components/ui/ScrollReveal'
import { MessageCircle, Truck, Clock } from 'lucide-react'
import { WHATSAPP_GENERAL_URL } from '@/lib/whatsapp'

export default function CTA() {
  const customOrderURL = `https://wa.me/919999999999?text=${encodeURIComponent(
    "Hi KnotLoop Studio! 👋\n\nI'd love to place a *Custom Order*. Let me share my vision with you!"
  )}`

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-cream border-t border-linen">
      {/* Glows */}
      <div className="absolute top-1/2 left-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none bg-kavi-glow blur-3xl opacity-60" aria-hidden="true" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none bg-kavi-glow-pink blur-3xl opacity-50" aria-hidden="true" />

      <div className="relative max-w-4xl mx-auto px-5 lg:px-10 text-center z-10">
        <ScrollReveal>
          {/* Label */}
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-kavi-purple/10 bg-kavi-purple/5 text-kavi-purple font-medium mb-5">
            ✦ Made Just for You
          </span>

          {/* Headline */}
          <h2 className="font-display text-5xl lg:text-6xl mb-6 text-espresso">
            Have Something <br className="hidden sm:inline" />
            <span className="text-kavi-gradient font-accent italic font-semibold">in Mind?</span>
          </h2>

          {/* Body */}
          <p className="font-body text-lg leading-relaxed mb-10 max-w-lg mx-auto text-clay">
            We love custom orders. Share your vision and we&apos;ll craft it into reality — one
            knot at a time.
          </p>

          {/* Big CTA */}
          <a
            href={customOrderURL}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-custom-order-btn"
            className="inline-flex items-center gap-3 font-body font-semibold text-lg px-10 py-4 rounded-full transition-all duration-300 hover:scale-105 bg-kavi-gradient text-white hover:shadow-[0_8px_30px_rgba(165,84,239,0.3)]"
          >
            <MessageCircle size={20} />
            Start Your Custom Order
          </a>

          {/* Sub-text badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-linen bg-white/50 backdrop-blur shadow-sm">
              <Clock size={14} className="text-kavi-purple" />
              <span className="font-body text-xs font-semibold text-espresso">
                Usually replies within 2 hours
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-linen bg-white/50 backdrop-blur shadow-sm">
              <Truck size={14} className="text-kavi-purple" />
              <span className="font-body text-xs font-semibold text-espresso">
                Free shipping on orders above ₹999
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
