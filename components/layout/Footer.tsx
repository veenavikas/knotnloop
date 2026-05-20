import Link from 'next/link'
import { MessageCircle, MapPin, Phone } from 'lucide-react'
import { WHATSAPP_GENERAL_URL } from '@/lib/whatsapp'

const InstagramIcon = ({ size = 24, className = '', style }: { size?: number; className?: string; style?: React.CSSProperties }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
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

export default function Footer() {
  return (
    <footer
      id="contact"
      className="font-body bg-sand border-t border-linen"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Col 1 — Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold mb-3 text-espresso">
              KnotLoop Studio
            </h3>
            <p className="text-sm leading-relaxed mb-6 text-clay">
              Handcrafted Macramé. Made with Love.
              <br />
              Every knot tells a story — yours.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/knotloopstudio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KnotLoop Studio on Instagram"
                className="w-10 h-10 rounded-full flex items-center justify-center border border-linen bg-white/50 backdrop-blur shadow-sm hover:scale-105 hover:bg-kavi-gradient hover:text-white text-espresso transition-all duration-300"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={WHATSAPP_GENERAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 rounded-full flex items-center justify-center border border-linen bg-white/50 backdrop-blur shadow-sm hover:scale-105 hover:bg-kavi-gradient hover:text-white text-espresso transition-all duration-300"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-5 text-espresso">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'Shop', href: '/shop' },
                { label: 'About', href: '/about' },
                { label: 'Custom Orders', href: '#contact' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-kavi-purple text-clay"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-5 text-espresso">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-kavi-purple" />
                <span className="text-sm text-clay">
                  Hyderabad, India
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-kavi-purple" />
                <a
                  href={WHATSAPP_GENERAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-kavi-purple text-clay transition-colors"
                >
                  +91-XXXXXXXXXX (WhatsApp)
                </a>
              </li>
              <li className="flex items-start gap-3">
                <InstagramIcon size={16} className="mt-0.5 shrink-0 text-kavi-purple" />
                <a
                  href="https://instagram.com/knotloopstudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-kavi-purple text-clay transition-colors"
                >
                  @knotloopstudio
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-linen flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-clay">
            © 2024 KnotLoop Studio · All pieces made to order with ♥
          </p>
          <p className="text-xs text-clay">
            Handcrafted in Hyderabad, India
          </p>
        </div>
      </div>
    </footer>
  )
}
