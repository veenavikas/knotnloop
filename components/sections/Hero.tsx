'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, MessageCircle, ChevronDown, Star } from 'lucide-react'
import { WHATSAPP_GENERAL_URL } from '@/lib/whatsapp'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
})

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cream flex items-center overflow-hidden texture-overlay pt-16"
    >
      {/* Decorative background Kavi glows */}
      <div
        className="absolute top-20 right-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none bg-kavi-glow blur-3xl opacity-70"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none bg-kavi-glow-pink blur-3xl opacity-60"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-20 w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-8 items-center">
          {/* LEFT — Text */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div {...fadeUp(0)}>
              <span
                className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-kavi-purple/20 bg-kavi-purple/5 text-kavi-purple font-medium"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-kavi-gradient animate-pulse"></span>
                Handcrafted in India
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-espresso"
              {...fadeUp(0.15)}
            >
              Where Every Knot{' '}
              <br />
              <span className="text-kavi-gradient font-accent italic font-semibold">Tells a Story.</span>
            </motion.h1>

            {/* Body */}
            <motion.p
              className="font-body text-lg leading-relaxed max-w-md text-clay"
              {...fadeUp(0.3)}
            >
              Handcrafted macramé wall art, plant hangers, and home décor — made with love,
              one knot at a time.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4 pt-2"
              {...fadeUp(0.45)}
            >
              <Link
                href="/shop"
                id="hero-shop-btn"
                className="inline-flex items-center gap-2 font-body font-semibold text-sm px-7 py-3.5 rounded-pill transition-all duration-200 hover:scale-105 hover:shadow-[0_8px_30px_rgba(165,84,239,0.3)] bg-kavi-gradient text-white"
              >
                <ShoppingBag size={16} />
                Shop Collection
              </Link>
              <a
                href={WHATSAPP_GENERAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp-btn"
                className="inline-flex items-center gap-2 font-body font-semibold text-sm px-7 py-3.5 rounded-pill border border-linen bg-cream text-bark transition-all duration-200 hover:border-kavi-purple hover:text-kavi-purple hover:scale-105 shadow-sm"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            </motion.div>
          </div>

          {/* RIGHT — Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div
              className="relative rounded-[2rem] overflow-hidden shadow-hover border border-linen/50 bg-sand"
              style={{ aspectRatio: '4/5' }}
            >
              <Image
                src="https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?auto=format&fit=crop&w=800&q=80"
                alt="Handcrafted macramé wall art in a beautiful boho living room"
                fill
                priority
                className="object-cover animate-[float_6s_ease-in-out_infinite]"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              {/* Placeholder gradient shown when image missing */}
              <div
                className="absolute inset-0 img-placeholder flex items-center justify-center"
                style={{ zIndex: -1 }}
                aria-hidden="true"
              >
                <span className="font-display text-4xl text-linen opacity-50">✦</span>
              </div>
            </div>

            {/* Floating badge */}
            <div
              className="absolute bottom-6 left-6 bg-white/80 backdrop-blur rounded-xl px-4 py-3 shadow-card border border-linen/50 flex items-center gap-3"
            >
              <div className="flex text-kavi-pink">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" className="text-kavi-coral" />
                ))}
              </div>
              <div>
                <p
                  className="font-body font-semibold text-sm text-espresso"
                >
                  4.9 Rating
                </p>
                <p className="font-body text-xs text-clay">
                  200+ Happy Customers
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-clay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <span className="font-mono text-xs tracking-widest uppercase opacity-60">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} className="opacity-60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
