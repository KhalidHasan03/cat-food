import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BadgeCheck,
  Heart,
  Leaf,
  PawPrint,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { useCategories, useProducts } from '@/hooks/useCatalog'
import { ProductCard, ProductCardSkeleton } from '@/components/product/ProductCard'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FormattedBlock, TestimonialCards } from '@/components/home/Highlights'
import { useSEO } from '@/lib/seo'

export function HomePage() {
  useSEO({
    description:
      'Premium cat food, treats and essentials in Bangladesh. Cash on delivery, vet-approved nutrition, fast delivery.',
    path: '/',
  })
  const { data: products, isLoading } = useProducts()
  const { data: categories } = useCategories()

  const featured = (products ?? []).filter((p) =>
    p.tags.some((t) => t === 'best-seller'),
  )
  const showProducts = featured.length >= 3 ? featured : products ?? []

  return (
    <>
      <Hero />

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Paw-picked"
          title="Shop by category"
          description="From everyday kibble to gourmet pate, find exactly what your cat deserves."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {(categories ?? []).map((c) => (
            <Link
              key={c.id}
              to={`/shop?category=${c.slug}`}
              className="group overflow-hidden rounded-3xl border border-sand bg-white p-4 text-center transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-meadow-600/10"
            >
              <div className="mx-auto mb-3 h-24 w-24 overflow-hidden rounded-2xl bg-sand sm:h-28 sm:w-28">
                {c.image_url && (
                  <img
                    src={c.image_url}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </div>
              <h3 className="font-display text-base font-semibold text-meadow-700">
                {c.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Best sellers"
            title="Loved by cats, trusted by owners"
            description="Our most-adored recipes — restocked weekly so whiskers never go hungry."
          />
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {isLoading
              ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : showProducts.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/shop">
                View all products <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <TrustBar />
      <FormattedBlock />
      <TestimonialCards />

      <section className="container-page py-16 sm:py-20">
        <div className="overflow-hidden rounded-4xl bg-meadow-600 px-8 py-14 text-center text-cream sm:px-14">
          <Heart className="mx-auto mb-4 h-10 w-10 text-leaf-300" aria-hidden="true" />
          <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
            Fresh deliveries arrive every week
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-meadow-100">
            Subscribe to our newsletter for feeding tips, new flavors and happy-cat
            stories. No spam — just whiskers.
          </p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="you@example.com"
              aria-label="Email address"
              className="h-12 flex-1 rounded-full border-2 border-meadow-500 bg-meadow-700/60 px-5 text-cream placeholder:text-meadow-200 focus:border-leaf-400 focus:outline-none"
            />
            <Button size="lg" className="bg-cream text-meadow-700 hover:bg-white">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60rem 30rem at 85% -10%, var(--color-leaf-100), transparent), radial-gradient(40rem 26rem at -10% 30%, var(--color-paw-200) 0%, var(--color-cream) 70%)',
        }}
      />
      <div className="container-page grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-leaf-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-meadow-700">
            <PawPrint className="h-4 w-4" /> Vet-approved nutrition
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] text-balance text-meadow-700 sm:text-5xl lg:text-6xl">
            Whisker-approved meals from <span className="text-paw-500">Meadow</span> to
            paw.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
            Premium cat food, treats and care essentials — chosen with love, delivered
            fast, cash on delivery. Your cat will notice. Owners will too.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/shop">
                Shop now <ShoppingBag className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/about">
                Our story <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/products/treats.svg"
              alt="Cat treats"
              className="aspect-[4/5] w-full rounded-4xl object-cover shadow-xl shadow-meadow-600/10"
              loading="eager"
            />
            <img
              src="/images/products/dry.svg"
              alt="Dry cat food"
              className="mt-8 aspect-[4/5] w-full rounded-4xl object-cover shadow-xl shadow-meadow-600/10"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-sand bg-white px-5 py-3 shadow-lg">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-meadow-50 text-meadow-600">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-meadow-700">
              40+ products in stock
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TrustBar() {
  const items = [
    { icon: Truck, title: 'Fast delivery', text: 'Across Bangladesh' },
    { icon: ShieldCheck, title: 'Cash on delivery', text: 'Pay when it arrives' },
    { icon: BadgeCheck, title: 'Vet approved', text: 'Nutrition you can trust' },
    { icon: Leaf, title: 'Quality ingredients', text: 'No nasty fillers' },
  ]
  return (
    <section className="border-y border-sand bg-sand/50">
      <div className="container-page grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-meadow-600 text-cream">
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">{item.title}</p>
              <p className="text-xs text-ink-soft">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}