import { Quote } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function FormattedBlock() {
  return (
    <section className="container-page py-16 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Why Meadow & Paw"
            title="Happy cats eat well. Owners relax."
            description="We source small-batch, nutrition-first recipes and deliver them to your door — so mealtime stays simple and joyful."
          />
          <ul className="mt-2 space-y-5">
            {[
              ['Easy ordering', 'Pick your paw-favorites in seconds and check out with just your name, phone number and address.'],
              ['Pay on delivery', 'No prepayment, no cards required. Pay in cash when your package arrives.'],
              ['Real-time confirmations', 'Get an order number instantly — we confirm every order personally.'],
            ].map(([title, text]) => (
              <li key={title} className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf-100 text-leaf-600">
                  <span className="text-sm font-bold">✓</span>
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-meadow-700">{title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-4xl bg-white p-6 shadow-sm sm:p-10">
          <Quote className="absolute right-6 top-6 h-10 w-10 text-leaf-100" aria-hidden="true" />
          <p className="font-display text-2xl font-medium leading-snug text-balance text-meadow-700">
            “Since we switched to Meadow & Paw, my cat’s coat is glossier, her energy is
            up, and — best of all — she finishes every single bowl.”
          </p>
          <div className="mt-8 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paw-200 font-display text-lg font-semibold text-paw-500">
              R
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Raisa Khan</p>
              <p className="text-xs text-ink-soft">Cat mom of Miko, Dhaka</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const testimonials = [
  {
    name: 'Tanvir Ahmed',
    pet: 'Luna, 3 yrs',
    text: 'Ordered late evening, food arrived the next morning. Luna ate it faster than I could pour it!',
  },
  {
    name: 'Nusrat Jahan',
    pet: 'Simon, 16 weeks',
    text: 'The kitten formula is a lifesaver. Simon is thriving and the delivery was completely hassle-free.',
  },
  {
    name: 'Arif Chowdhury',
    pet: 'Billi & Billa',
    text: 'Two cats, both picky. Both clean their bowls now. The salmon oil did wonders for their coats.',
  },
]

export function TestimonialCards() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Happy homes"
          title="What cat parents say"
          description="Real reviews from real whisker-supervisors across the country."
        />
        <div className="grid gap-5 sm:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-sand bg-cream p-6"
            >
              <Quote className="h-6 w-6 text-paw-400" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-meadow-100 text-sm font-bold text-meadow-700">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-soft">{t.pet}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}