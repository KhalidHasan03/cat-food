import { Link } from 'react-router-dom'
import { Leaf, PawPrint, Heart, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useSEO } from '@/lib/seo'

const values = [
  {
    icon: Leaf,
    title: 'Honest food',
    text: 'No mystery meals. Every recipe lists real ingredients with clear nutrition.',
  },
  {
    icon: Heart,
    title: 'Cat-first',
    text: 'Taste-tested by our own cats before anything reaches the shop.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable delivery',
    text: 'Cash on delivery, careful packaging, and a team that actually answers the phone.',
  },
  {
    icon: PawPrint,
    title: 'Community',
    text: 'Feeding advice, safety recalls and real conversations with cat parents like you.',
  },
]

export function AboutPage() {
  useSEO({
    title: 'About us',
    description:
      'Meadow & Paw is a Bangladeshi cat-food brand built on honest ingredients and cash-on-delivery convenience.',
    path: '/about',
  })

  return (
    <div className="container-page py-14 sm:py-20">
      <SectionHeading
        eyebrow="Our story"
        title="From one picky cat to a pantry full of happy tails"
        description="Meadow & Paw started in a tiny apartment when our rescue cat, Meadow, rejected every commercial food we tried. We couldn't find honest, tasty, affordable cat food in Bangladesh — so we built it."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <div
            key={v.title}
            className="rounded-3xl border border-sand bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-meadow-600/10"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-meadow-50 text-meadow-600">
              <v.icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-meadow-700">
              {v.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 overflow-hidden rounded-4xl bg-meadow-600 px-8 py-14 text-center text-cream">
        <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
          Every order, packed with care
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-meadow-100">
          We inspect every pouch, pack orders the same day, and follow up personally so
          your cat never waits longer than they should.
        </p>
        <Button asChild size="lg" className="mt-8 bg-cream text-meadow-700 hover:bg-white">
          <Link to="/shop">Meet the menu</Link>
        </Button>
      </div>
    </div>
  )
}