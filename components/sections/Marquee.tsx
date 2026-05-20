export default function Marquee() {
  const items = [
    'Wall Hangings',
    'Plant Hangers',
    'Table Runners',
    'Macramé Bags',
    'Custom Orders',
    'Gift Sets',
    'Boho Decor',
    'Made to Order',
  ]

  // Duplicate for seamless loop
  const allItems = [...items, ...items]

  return (
    <div
      className="py-3.5 overflow-hidden"
      style={{ backgroundColor: 'var(--color-terracotta)' }}
      aria-label="Product categories"
    >
      <div
        className="flex whitespace-nowrap marquee-track"
        style={{ animation: 'marquee 30s linear infinite' }}
      >
        {allItems.map((item, i) => (
          <span
            key={i}
            className="font-accent italic tracking-[0.12em] text-sm mx-6 flex items-center gap-4"
            style={{ color: 'var(--color-cream)' }}
          >
            ✦ {item}
          </span>
        ))}
      </div>
    </div>
  )
}
