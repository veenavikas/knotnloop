'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { products } from '@/components/data/products'
import ProductCard from '@/components/ui/ProductCard'
import ScrollReveal from '@/components/ui/ScrollReveal'
import type { Product } from '@/components/data/products'

type CategoryFilter = 'All' | Product['category']

const CATEGORIES: CategoryFilter[] = ['All', 'Wall Hanging', 'Plant Hanger', 'Table Runner', 'Bag', 'Custom']

export default function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All')

  const filtered =
    activeCategory === 'All'
      ? products.slice(0, 6)
      : products.filter((p) => p.category === activeCategory).slice(0, 6)

  return (
    <section
      id="collection"
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-kavi-purple/10 bg-kavi-purple/5 text-kavi-purple font-medium mb-3"
          >
            ✦ Our Collection
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl mb-4 text-espresso"
          >
            Handcrafted With <span className="text-kavi-gradient font-accent italic font-semibold">Intention</span>
          </h2>
          <p
            className="font-body text-base max-w-lg mx-auto text-clay"
          >
            Every piece is made to order. No mass production. Ever.
          </p>
        </ScrollReveal>

        {/* Filter Tabs */}
        <ScrollReveal delay={0.1} className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase().replace(' ', '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`font-body text-sm px-4 py-2 rounded-full border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-kavi-gradient text-white border-transparent shadow-[0_4px_15px_rgba(165,84,239,0.2)]'
                  : 'bg-sand text-bark border-linen hover:border-kavi-purple/40 hover:text-kavi-purple'
              }`}
            >
              {cat}
            </button>
          ))}
        </ScrollReveal>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.08}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-3 text-center py-16">
                <p className="font-accent italic text-xl text-clay">
                  Coming soon — reach out on WhatsApp for custom orders!
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* See All Link */}
        <ScrollReveal delay={0.2} className="text-center mt-12">
          <Link
            href="/shop"
            id="see-all-products-btn"
            className="inline-flex items-center gap-2 font-body font-semibold text-sm group transition-all duration-200 text-kavi-purple hover:opacity-85"
          >
            See All Products
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1.5"
            />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
