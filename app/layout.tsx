import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans, Cormorant_Garamond, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'KnotLoop Studio — Handcrafted Macramé & Fiber Art',
  description:
    'Handcrafted macramé wall art, plant hangers, table runners, and home décor — made with love, one knot at a time. Based in Hyderabad, India.',
  keywords: [
    'macramé',
    'wall hanging',
    'plant hanger',
    'boho decor',
    'handcrafted',
    'India',
    'KnotLoop Studio',
  ],
  openGraph: {
    title: 'KnotLoop Studio — Handcrafted Macramé & Fiber Art',
    description: 'Every knot tells a story. Shop handcrafted macramé made to order.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} ${cormorantGaramond.variable} ${jetbrainsMono.variable}`}
      style={
        {
          '--font-display': 'var(--font-playfair), serif',
          '--font-body': 'var(--font-dm-sans), sans-serif',
          '--font-accent': 'var(--font-cormorant), serif',
          '--font-mono': 'var(--font-mono), monospace',
        } as React.CSSProperties
      }
    >
      <body className="font-body bg-cream text-bark antialiased selection:bg-kavi-pink/20">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
