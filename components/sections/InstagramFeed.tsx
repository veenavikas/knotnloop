import Image from 'next/image'
import ScrollReveal from '@/components/ui/ScrollReveal'

const InstagramIcon = ({ size = 24, className = '', color = 'currentColor', style }: { size?: number; className?: string; color?: string; style?: React.CSSProperties }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const igImages = [
  { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80', alt: 'Bohemian wall hanging on Instagram' },
  { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80', alt: 'Cascading plant hangers on Instagram' },
  { src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80', alt: 'Boho table runner on Instagram' },
  { src: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=600&q=80', alt: 'Macramé tote bag on Instagram' },
  { src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80', alt: 'Macramé wall art in boho living room' },
  { src: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=600&q=80', alt: 'Custom macramé piece on Instagram' },
]

export default function InstagramFeed() {
  return (
    <section className="py-20 lg:py-28 bg-sand">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-10">
          <h2 className="font-display text-4xl lg:text-5xl mb-3 text-espresso">
            Follow Our Journey
          </h2>
          <a
            href="https://instagram.com/knotloopstudio"
            target="_blank"
            rel="noopener noreferrer"
            id="instagram-handle-link"
            className="inline-flex items-center gap-2 font-body text-sm transition-colors hover:text-kavi-purple text-clay"
          >
            <InstagramIcon size={16} />
            @knotloopstudio
          </a>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {igImages.map((img, i) => (
            <ScrollReveal key={i} delay={i * 0.07}>
              <a
                href="https://instagram.com/knotloopstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-xl overflow-hidden shadow-sm"
                style={{ aspectRatio: '1' }}
                aria-label={`View post: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
                {/* Fallback */}
                <div className="absolute inset-0 img-placeholder -z-10" aria-hidden="true" />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-espresso/60">
                  <InstagramIcon size={24} color="white" />
                  <span className="text-cream font-body text-xs font-medium">View Post</span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
