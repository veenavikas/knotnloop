'use client'
import { useState } from 'react'
import Image from 'next/image'
import { products } from '@/components/data/products'
import ProductCard from '@/components/ui/ProductCard'
import ScrollReveal from '@/components/ui/ScrollReveal'
import type { Product } from '@/components/data/products'
import { motion, AnimatePresence } from 'framer-motion'

type CategoryFilter = 'All' | Product['category']
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'new'

const CATEGORIES: CategoryFilter[] = [
  'All', 'Wall Hanging', 'Plant Hanger', 'Table Runner', 'Bag', 'Custom',
]

function parsePriceValue(price: string): number {
  return parseInt(price.replace(/[^\d]/g, '')) || 0
}

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All')
  const [sort, setSort] = useState<SortOption>('default')
  const [visibleCount, setVisibleCount] = useState(9)

  let filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory)

  if (sort === 'price-asc') {
    filtered = [...filtered].sort((a, b) => parsePriceValue(a.price) - parsePriceValue(b.price))
  } else if (sort === 'price-desc') {
    filtered = [...filtered].sort((a, b) => parsePriceValue(b.price) - parsePriceValue(a.price))
  } else if (sort === 'new') {
    filtered = [...filtered].filter((p) => p.tag === 'New').concat(
      filtered.filter((p) => p.tag !== 'New')
    )
  }

  const visible = filtered.slice(0, visibleCount)

  return (
    <>      {/* Hero Banner */}
      <section
        className="relative pt-32 pb-16 text-center overflow-hidden bg-sand"
      >
        {/* Glow behind title */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full pointer-events-none bg-kavi-glow blur-3xl opacity-60" aria-hidden="true" />

        <div className="max-w-3xl mx-auto px-5 relative z-10">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-kavi-purple/10 bg-kavi-purple/5 text-kavi-purple font-medium mb-3">
            ✦ Browse Everything
          </span>
          <h1 className="font-display text-5xl lg:text-6xl mb-4 text-espresso">
            Our Handcrafted <span className="text-kavi-gradient font-accent italic font-semibold">Collection</span>
          </h1>
          <p className="font-body text-base text-clay">
            Each piece is made to order. No mass production. Delivered with love.
          </p>
        </div>
      </section>

      {/* Filter + Sort Bar */}
      <section className="sticky top-16 z-20 border-b border-linen bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                id={`shop-filter-${cat.toLowerCase().replace(' ', '-')}`}
                onClick={() => { setActiveCategory(cat); setVisibleCount(9) }}
                className={`font-body text-sm px-4 py-1.5 rounded-full border transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-kavi-gradient text-white border-transparent shadow-[0_4px_15px_rgba(165,84,239,0.15)]'
                    : 'bg-sand text-bark border-linen hover:border-kavi-purple/40 hover:text-kavi-purple'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            id="shop-sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="font-body text-sm px-3 py-1.5 rounded-lg border border-linen bg-white text-bark cursor-pointer hover:border-kavi-purple/40 focus:outline-none focus:border-kavi-purple transition-colors"
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="new">New First</option>
          </select>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${sort}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {visible.map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 0.05}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Load More */}
          {visibleCount < filtered.length && (
            <div className="text-center mt-12">
              <button
                id="load-more-btn"
                onClick={() => setVisibleCount((n) => n + 9)}
                className="font-body font-semibold text-sm px-8 py-3 rounded-full border border-linen bg-white text-bark transition-all duration-200 hover:border-kavi-purple hover:text-kavi-purple hover:scale-105 shadow-sm"
              >
                Load More ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="font-accent italic text-xl text-clay">
                No products in this category yet. Chat with us for custom orders!
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
