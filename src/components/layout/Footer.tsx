import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { SITE } from '@/lib/constants'

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" {...props}>
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.6 1.6-1.6h1.3V4.8c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8Z" />
    </svg>
  )
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

const shop = [
  { to: '/shop', label: 'All Products' },
  { to: '/shop?category=dry-food', label: 'Dry Food' },
  { to: '/shop?category=wet-food', label: 'Wet Food' },
  { to: '/shop?category=treats-snacks', label: 'Treats & Snacks' },
  { to: '/shop?category=kitten-food', label: 'Kitten Food' },
]

const company = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQ' },
  { to: '/shipping-returns', label: 'Shipping & Returns' },
  { to: '/privacy', label: 'Privacy Policy' },
]

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-auto bg-meadow-800 text-cream">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-meadow-100">
            {SITE.tagline}. Nutritious, vet-approved food and treats — delivered to your
            door with care.
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href={SITE.social.facebook}
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-meadow-700 transition-colors hover:bg-meadow-600"
            >
              <FacebookIcon aria-hidden="true" />
            </a>
            <a
              href={SITE.social.instagram}
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-meadow-700 transition-colors hover:bg-meadow-600"
            >
              <InstagramIcon aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Shop">
          <h3 className="font-display text-lg font-semibold">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-meadow-100">
            {shop.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="transition-colors hover:text-leaf-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3 className="font-display text-lg font-semibold">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-meadow-100">
            {company.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="transition-colors hover:text-leaf-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-lg font-semibold">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-meadow-100">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" />
              <a href={`tel:${SITE.supportPhone}`} className="hover:text-leaf-300">
                {SITE.supportPhone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" />
              <a href={`mailto:${SITE.email}`} className="hover:text-leaf-300">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" />
              Dhaka, Bangladesh
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-meadow-700">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-meadow-200 sm:flex-row">
          <p>© {YEAR} Meadow &amp; Paw. All rights reserved.</p>
          <p>
            Made with care for cats everywhere. <span className="text-paw-400">&#9829;</span>
          </p>
        </div>
      </div>
    </footer>
  )
}