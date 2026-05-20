'use client'
import Image from 'next/image'
import { getWhatsAppLink, type Product } from '@/components/data/products'
import { MessageCircle, Tag } from 'lucide-react'

interface Props {
  product: Product
  delay?: number
}
const TAG_STYLES: Record<string, string> = {
  Bestseller: 'bg-kavi-gradient text-white shadow-sm',
  New: 'bg-sage text-white shadow-sm',
  'Custom Order': 'bg-kavi-pink text-white shadow-sm',
}

export default function ProductCard({ product }: Props) {
  const handleOrder = () => {
    window.open(getWhatsAppLink(product.whatsappMessage), '_blank')
  }

  return (
    <div
      className="group relative bg-white rounded-card border border-linen/50 shadow-sm hover:shadow-xl hover:border-linen transition-all duration-300 hover:-translate-y-1.5 overflow-hidden cursor-pointer flex flex-col justify-between h-full"
      onClick={handleOrder}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleOrder()}
      aria-label={`Order ${product.name} on WhatsApp`}
    >
      <div>
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-sand rounded-t-card">
          {/* Tag Badge */}
          {product.tag && (
            <span
              className={`absolute top-3 left-3 z-10 flex items-center gap-1 text-[10px] font-mono uppercase font-semibold px-2.5 py-1 rounded-full ${TAG_STYLES[product.tag]}`}
            >
              <Tag size={10} />
              {product.tag}
            </span>
          )}

          {/* Product Image */}
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={(e) => {
              // Show placeholder gradient if image missing
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
            }}
          />

          {/* Fallback gradient when no image */}
          <div className="absolute inset-0 img-placeholder -z-0" aria-hidden="true" />
        </div>

        {/* Content */}
        <div className="p-4 pb-0">
          <p className="text-[10px] font-mono tracking-wider uppercase text-kavi-purple/80 font-medium mb-1">
            {product.category}
          </p>
          <h3 className="font-display text-lg font-medium leading-snug mb-1 text-espresso group-hover:text-kavi-purple transition-colors">
            {product.name}
          </h3>
          <p className="text-xs font-body leading-relaxed mb-3 text-clay">
            {product.description}
          </p>
        </div>
      </div>

      <div className="p-4 pt-0">
        <div className="flex items-center justify-between">
          <span className="font-body font-semibold text-lg text-espresso">
            {product.price}
          </span>
        </div>

        {/* CTA Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleOrder()
          }}
          id={`order-btn-${product.id}`}
          className="mt-3 w-full flex items-center justify-center gap-2 border border-linen bg-cream text-bark font-body font-semibold text-sm py-2.5 rounded-full transition-all duration-300 group-hover:bg-kavi-gradient group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_4px_15px_rgba(165,84,239,0.2)]"
        >
          <MessageCircle size={15} />
          Order on WhatsApp
        </button>
      </div>
    </div>
  )
}
