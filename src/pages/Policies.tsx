import { useSEO } from '@/lib/seo'

export function ShippingReturnsPage() {
  useSEO({
    title: 'Shipping & returns',
    description: 'Shipping times, cash on delivery and the Meadow & Paw returns policy.',
    path: '/shipping-returns',
  })

  const items = [
    {
      title: 'Delivery & shipping',
      points: [
        'We ship nationwide across Bangladesh to all major cities.',
        'Orders placed before 12pm are usually dispatched the same working day.',
        'Typical delivery time is 2–4 working days depending on your city.',
        'Cash on delivery (COD) is available everywhere we ship.',
        'A flat delivery fee applies, and it is free on orders over ৳1,500.',
      ],
    },
    {
      title: 'Ordering & confirmation',
      points: [
        'Place your order with just your name, phone number and address.',
        'You will receive an order number immediately after ordering.',
        'We personally confirm every order by phone or WhatsApp before dispatch.',
        'Keep your order number handy in case you need help from us.',
      ],
    },
    {
      title: 'Returns & refunds',
      points: [
        'If your order arrives damaged or with the wrong items, contact us within 48 hours with photos.',
        'Food products are quality-checked and sealed; please check the package on arrival.',
        'Refunds for eligible COD orders are processed as a bank transfer or store credit.',
        'We cannot accept returns of partially consumed food for hygiene reasons.',
      ],
    },
  ]

  return (
    <div className="container-page max-w-3xl py-14 sm:py-20">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-leaf-600">
        Policies
      </p>
      <h1 className="mt-1 font-display text-4xl font-semibold text-meadow-700">
        Shipping, COD & returns
      </h1>
      <p className="mt-2 text-ink-soft">
        Simple, transparent policies — because feeding your cat should never be
        stressful.
      </p>

      <div className="mt-10 space-y-6">
        {items.map((s) => (
          <section key={s.title} className="rounded-3xl border border-sand bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-meadow-700">
              {s.title}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft marker:text-leaf-500">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

export function PrivacyPage() {
  useSEO({
    title: 'Privacy policy',
    description: 'How Meadow & Paw collects, uses and protects your information.',
    path: '/privacy',
  })

  return (
    <div className="container-page max-w-3xl py-14 sm:py-20">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-leaf-600">
        Legal
      </p>
      <h1 className="mt-1 font-display text-4xl font-semibold text-meadow-700">
        Privacy policy
      </h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-ink-soft">
        <p>
          Meadow &amp; Paw respects your privacy. This page explains what we collect and
          how we use it when you shop with us.
        </p>
        <section>
          <h2 className="font-display text-lg font-semibold text-meadow-700">
            What we collect
          </h2>
          <p>
            To fulfil your orders we collect your name, phone number, delivery address and
            optionally your email address. We also store a record of what you ordered.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-meadow-700">
            How we use it
          </h2>
          <p>
            Your information is used only to process and deliver your order, send
            confirmation notices, and provide customer support. We do not sell, rent or
            trade your personal data to anyone.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-meadow-700">
            Payments
          </h2>
          <p>
            We operate on cash on delivery only. We never collect, store or process card
            details on this website, so there is no card information to leak.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-meadow-700">
            Your rights
          </h2>
          <p>
            You may request access to, correction of, or deletion of your personal data at
            any time by contacting us. We keep order records only for as long as needed to
            serve you and comply with legal obligations.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-meadow-700">
            Contact
          </h2>
          <p>
            Questions about this policy? Email us at hello@meadowandpaw.com and we will
            respond promptly.
          </p>
        </section>
      </div>
    </div>
  )
}