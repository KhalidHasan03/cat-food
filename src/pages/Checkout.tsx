import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Banknote,
  Lock,
  PhoneCall,
  Quote,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { FieldError, FieldLabel, Input, Select, Textarea } from '@/components/ui/Field'
import { useCartStore, useCartSubtotal } from '@/store/cart'
import { useUIStore } from '@/store/ui'
import { checkoutSchema } from '@/lib/validation'
import type { CheckoutValues } from '@/lib/validation'
import { SITE, deliveryFeeFor } from '@/lib/constants'
import { formatBDT } from '@/lib/format'
import { useSEO } from '@/lib/seo'

export function CheckoutPage() {
  useSEO({ title: 'Checkout', path: '/checkout' })
  const items = useCartStore((s) => s.items)
  const clear = useCartStore((s) => s.clear)
  const subtotal = useCartSubtotal()
  const showToast = useUIStore((s) => s.showToast)
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { city: 'Dhaka' },
  })

  if (items.length === 0) {
    return (
      <div className="container-page flex flex-col items-center py-24 text-center">
        <ShoppingBag className="h-12 w-12 text-meadow-400" aria-hidden="true" />
        <h1 className="mt-4 font-display text-3xl font-semibold text-meadow-700">
          Nothing to check out yet
        </h1>
        <p className="mt-2 text-ink-soft">Add a few favourites first.</p>
        <Button asChild className="mt-6">
          <Link to="/shop">Continue shopping</Link>
        </Button>
      </div>
    )
  }

  const onSubmit = async (values: CheckoutValues) => {
    try {
      setSubmitting(true)
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          items: items.map((i) => ({
            product_id: i.product_id,
            product_name: i.name,
            unit_price: i.price,
            quantity: i.quantity,
          })),
          subtotal,
          delivery_fee: deliveryFeeFor(subtotal),
        }),
      })
      const payload = (await res.json()) as { ok: boolean; order_number?: string; error?: string }
      if (!res.ok || !payload.ok) {
        throw new Error(payload.error ?? 'Could not place your order')
      }
      const orderNumber = payload.order_number ?? ''
      clear()
      navigate(`/order-confirmation?order=${encodeURIComponent(orderNumber)}`, {
        replace: true,
      })
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.',
        'error',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container-page grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_380px]">
      <div>
        <h1 className="font-display text-4xl font-semibold text-meadow-700">Checkout</h1>
        <p className="mt-1 flex items-center gap-2 text-ink-soft">
          <Lock className="h-4 w-4 text-leaf-500" aria-hidden="true" />
          Cash on delivery — no prepayment needed.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-8 space-y-8"
          aria-label="Delivery details"
        >
          <section className="rounded-3xl border border-sand bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-meadow-700">
              Delivery details
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="name" required>
                  Full name
                </FieldLabel>
                <Input
                  id="name"
                  autoComplete="name"
                  placeholder="e.g. Raisa Khan"
                  aria-invalid={Boolean(errors.name)}
                  {...register('name')}
                />
                <FieldError message={errors.name?.message} />
              </div>
              <div>
                <FieldLabel htmlFor="phone" required>
                  Mobile number
                </FieldLabel>
                <Input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="01712345678"
                  aria-invalid={Boolean(errors.phone)}
                  {...register('phone')}
                />
                <FieldError message={errors.phone?.message} />
              </div>
              <div className="sm:col-span-2">
                <FieldLabel htmlFor="email">Email (optional)</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register('email')}
                />
                <FieldError message={errors.email?.message} />
              </div>
              <div className="sm:col-span-2">
                <FieldLabel htmlFor="address" required>
                  Delivery address
                </FieldLabel>
                <Textarea
                  id="address"
                  autoComplete="street-address"
                  placeholder="House #, road, area, landmark…"
                  aria-invalid={Boolean(errors.address)}
                  {...register('address')}
                />
                <FieldError message={errors.address?.message} />
              </div>
              <div>
                <FieldLabel htmlFor="city" required>
                  City
                </FieldLabel>
                <Select id="city" aria-invalid={Boolean(errors.city)} {...register('city')}>
                  {SITE.cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
                <FieldError message={errors.city?.message} />
              </div>
              <div>
                <FieldLabel htmlFor="notes">Order notes (optional)</FieldLabel>
                <Input
                  id="notes"
                  placeholder="Any special instructions…"
                  {...register('notes')}
                />
                <FieldError message={errors.notes?.message} />
              </div>
            </div>
          </section>

          <section className="flex items-center gap-3 rounded-3xl bg-leaf-100 p-5 text-sm font-medium text-meadow-800">
            <Banknote className="h-6 w-6 shrink-0 text-meadow-600" aria-hidden="true" />
            <p>
              You'll pay <strong>{formatBDT(subtotal + deliveryFeeFor(subtotal))}</strong>{' '}
              in cash when your order is delivered.
            </p>
          </section>

          <Button
            type="submit"
            size="lg"
            fullWidth
            loading={submitting}
            disabled={items.length === 0}
          >
            {submitting ? 'Placing your order…' : 'Place order'}
          </Button>
          {!submitting && (
            <p className="text-center text-xs text-ink-soft">
              By ordering you agree to be contacted about your delivery at the phone
              number provided.
            </p>
          )}
        </form>
      </div>

      <aside className="h-fit rounded-3xl border border-sand bg-white p-6 lg:sticky lg:top-24">
        <h2 className="font-display text-xl font-semibold text-meadow-700">
          Order summary
        </h2>
        <ul className="mt-4 divide-y divide-sand text-sm">
          {items.map((item) => (
            <li key={item.product_id} className="flex justify-between gap-3 py-2.5">
              <span className="text-ink">
                {item.name}
                <span className="text-ink-soft"> × {item.quantity}</span>
              </span>
              <span className="shrink-0 font-semibold">
                {formatBDT(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-2.5 border-t border-dashed border-sand pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-soft">Subtotal</dt>
            <dd className="font-semibold">{formatBDT(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-soft">Delivery</dt>
            <dd className="font-semibold">
              {deliveryFeeFor(subtotal) === 0 ? 'Free' : formatBDT(deliveryFeeFor(subtotal))}
            </dd>
          </div>
          <div className="flex justify-between border-t border-dashed border-sand pt-3 text-base font-bold text-meadow-700">
            <dt>Total (COD)</dt>
            <dd>{formatBDT(subtotal + deliveryFeeFor(subtotal))}</dd>
          </div>
        </dl>
        <div className="mt-5 space-y-2.5 text-xs text-ink-soft">
          <p className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-leaf-500" /> Delivery in 2–4 days
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-leaf-500" /> Quality checked before
            dispatch
          </p>
          <p className="flex items-center gap-2">
            <PhoneCall className="h-4 w-4 text-leaf-500" /> Support: {SITE.supportPhone}
          </p>
        </div>
      </aside>
    </div>
  )
}

export function OrderConfirmationPage() {
  useSEO({ title: 'Order confirmed', path: '/order-confirmation' })
  const [params] = useState(() => new URLSearchParams(window.location.search))
  const orderNumber = params.get('order') ?? ''

  return (
    <div className="container-page flex flex-col items-center py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-leaf-100 text-leaf-600">
        <ShieldCheck className="h-10 w-10" aria-hidden="true" />
      </div>
      <h1 className="mt-6 font-display text-4xl font-semibold text-balance text-meadow-700">
        Order confirmed, thank you!
      </h1>
      <p className="mt-3 max-w-md leading-relaxed text-ink-soft">
        {orderNumber ? (
          <>
            Your order number is{' '}
            <strong className="text-meadow-700">#{orderNumber}</strong>. We've received
            your details and will confirm your delivery by phone or WhatsApp shortly.
          </>
        ) : (
          <>
            We've received your order and will confirm your delivery by phone or WhatsApp
            shortly.
          </>
        )}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link to="/shop">Continue shopping</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/contact">Need help?</Link>
        </Button>
      </div>
      <p className="mt-8 flex items-center gap-2 text-xs text-ink-soft">
        <Quote className="h-3.5 w-3.5" aria-hidden="true" />
        Keep your order number handy for tracking.
      </p>
    </div>
  )
}