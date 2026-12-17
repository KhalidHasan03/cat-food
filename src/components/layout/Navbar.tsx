import { useState } from 'react'
import { useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Package, Search, ShoppingBag, Truck, X } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Field'
import { useCartCount } from '@/store/cart'
import { useUIStore } from '@/store/ui'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const cartCount = useCartCount()
  const setCartOpen = useUIStore((s) => s.setCartOpen)
  const setSearchOpen = useUIStore((s) => s.setSearchOpen)
  const { mobileNavOpen, setMobileNavOpen } = useUIStore()

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream/90 backdrop-blur-md">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" aria-label="Meadow & Paw home">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    isActive
                      ? 'bg-meadow-100 text-meadow-700'
                      : 'text-ink-soft hover:bg-meadow-50 hover:text-meadow-700',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart, ${cartCount} items`}
              className="relative"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-paw-500 px-1 text-[10px] font-bold text-white">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileNavOpen}
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileNavOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-sand bg-cream md:hidden"
            aria-label="Mobile"
          >
            <div className="container-page flex flex-col gap-1 py-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileNavOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-2xl px-4 py-3 text-sm font-semibold',
                      isActive
                        ? 'bg-meadow-100 text-meadow-700'
                        : 'text-ink-soft hover:bg-meadow-50',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUIStore()
  const [term, setTerm] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => document.getElementById('search-input')?.focus(), 60)
      return () => clearTimeout(t)
    }
  }, [searchOpen])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchOpen(false)
    navigate(term.trim() ? `/shop?search=${encodeURIComponent(term.trim())}` : '/shop')
    setTerm('')
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-ink/50 p-4 pt-24 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Search">
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={submit}
            className="w-full max-w-xl rounded-3xl bg-white p-3 shadow-2xl"
          >
            <div className="flex items-center gap-2">
              <Search className="ml-2 h-5 w-5 text-meadow-400" aria-hidden="true" />
              <Input
                id="search-input"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Search treats, kibble, kittens…"
                className="border-none text-base shadow-none focus:border-transparent"
                aria-label="Search products"
              />
              <Button size="sm" type="submit">
                Search
              </Button>
              <Button variant="ghost" size="icon" type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">
                <X className="h-5 w-5" />
              </Button>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  )
}

export function AnnouncementBar() {
  return (
    <div className="bg-meadow-700 text-cream">
      <div className="container-page flex flex-col items-center justify-between gap-1 py-2 text-center text-xs font-medium sm:flex-row sm:text-sm">
        <p className="flex items-center gap-1.5">
          <Truck className="h-4 w-4" aria-hidden="true" /> Free delivery on orders over
          ৳1,500
        </p>
        <p className="flex items-center gap-1.5">
          <Package className="h-4 w-4" aria-hidden="true" /> Cash on delivery across
          Bangladesh
        </p>
      </div>
    </div>
  )
}