import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { useSEO } from '@/lib/seo'

const faqs = [
  {
    q: 'How does cash on delivery work?',
    a: 'Simply place your order with your name, phone number and address. No prepayment is needed — you pay in cash when the courier hands you your package. We confirm every order personally before dispatch.',
  },
  {
    q: 'Which areas do you deliver to?',
    a: 'We currently deliver across all major cities in Bangladesh including Dhaka, Chattogram, Khulna, Rajshahi, Sylhet, Barishal, Rangpur and Mymensingh. Typical delivery takes 2–4 working days.',
  },
  {
    q: 'Is there a delivery fee?',
    a: 'A flat delivery fee applies to orders below the free-delivery threshold. Orders over ৳1,500 get free delivery automatically.',
  },
  {
    q: 'How do I know my order was received?',
    a: 'Immediately after ordering you will see a confirmation screen with your order number. We also reach out by phone or WhatsApp to confirm and arrange your delivery.',
  },
  {
    q: 'My cat is a picky eater. What should I try?',
    a: 'Start with our freeze-dried chicken treats or salmon pate — high-aroma foods are usually the hardest for picky cats to resist. You can also message us for a personal recommendation.',
  },
  {
    q: 'Can I change or cancel my order?',
    a: 'Yes, as long as it has not been dispatched. Contact us on WhatsApp or by phone as soon as possible with your order number and we will sort it out.',
  },
  {
    q: 'Is your food safe for kittens?',
    a: 'We carry dedicated kitten formulas for growth. For general adult ranges we recommend following the feeding guide on the pack and consulting your vet for exact portions.',
  },
]

export function FAQPage() {
  useSEO({
    title: 'FAQ',
    description: 'Answers about Meadow & Paw delivery, cash on delivery, ingredients and feeding.',
    path: '/faq',
  })
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="container-page max-w-3xl py-14 sm:py-20">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-leaf-600">
        FAQ
      </p>
      <h1 className="mt-1 font-display text-4xl font-semibold text-meadow-700">
        Frequently asked questions
      </h1>
      <p className="mt-2 text-ink-soft">
        Everything cat parents usually wonder about, answered.
      </p>

      <div className="mt-10 divide-y divide-sand rounded-3xl border border-sand bg-white">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <div key={f.q}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-semibold text-ink">{f.q}</span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-meadow-500 transition-transform',
                    isOpen && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <p className="px-5 pb-5 text-sm leading-relaxed text-ink-soft">{f.a}</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}