import { Link } from 'react-router-dom'
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useCartStore, useCartSubtotal } from '@/store/cart'
import { deliveryFeeFor, isFreeDelivery, SHOP } from '@/lib/constants'
import { formatBDT } from '@/lib/format'
import { useSEO } from '@/lib/seo'

export function CartPage() {
  useSEO({ title: 'Cart', path: '/cart' })
  const items = useCartStore((s) => s.items)
  const { updateQuantity, remove } = useCartStore()
  const subtotal = useCartSubtotal()

  if (items.length === 0) {
    return (
      <div className="container-page flex flex-col items-center py-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-meadow-50 text-meadow-400">
          <ShoppingBag className="h-9 w-9" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-semibold text-meadow-700">
          Your cart is empty
        </h1>
        <p className="mt-2 max-w-sm text-ink-soft">
          Let's fix that. Your cat has opinions about dinner.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link to="/shop">Browse the shop</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container-page py-10 sm:py-14">
      <h1 className="font-display text-4xl font-semibold text-meadow-700">Your cart</h1>
      <p className="mt-1 text-ink-soft">
        {items.length} {items.length === 1 ? 'item' : 'items'} — pay cash on delivery.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-sand rounded-3xl border border-sand bg-white">
          {items.map((item) => (
            <li key={item.product_id} className="flex gap-4 p-4 sm:p-5">
              <Link
                to={`/product/${item.slug}`}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-sand sm:h-28 sm:w-28"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                )}
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <Link
                    to={`/product/${item.slug}`}
                    className="line-clamp-2 font-display text-base font-semibold text-ink hover:text-meadow-600"
                  >
                    {item.name}
                  </Link>
                  <button
                    onClick={() => remove(item.product_id)}
                    aria-label={`Remove ${item.name}`}
                    className="text-ink-soft/50 transition-colors hover:text-[#b4463a]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <div className="flex items-center rounded-full border border-sand">
                    <button
                      onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="flex h-9 w-9 items-center justify-center text-ink-soft hover:text-meadow-700"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                      aria-label="Increase quantity"
                      className="flex h-9 w-9 items-center justify-center text-ink-soft hover:text-meadow-700 disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="font-bold text-meadow-700">
                    {formatBDT(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-3xl border border-sand bg-white p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-semibold text-meadow-700">
            Order summary
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd className="font-semibold">{formatBDT(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Delivery</dt>
              <dd className="font-semibold">
                {deliveryFeeFor(subtotal) === 0
                  ? 'Free'
                  : formatBDT(deliveryFeeFor(subtotal))}
              </dd>
            </div>
            <div className="flex justify-between border-t border-dashed border-sand pt-3 text-base font-bold text-meadow-700">
              <dt>Total</dt>
              <dd>{formatBDT(subtotal + deliveryFeeFor(subtotal))}</dd>
            </div>
          </dl>

          {!isFreeDelivery(subtotal) && (
            <div className="mt-4 rounded-2xl bg-leaf-100 p-3 text-xs font-medium text-meadow-800">
              Add{' '}
              <strong>{formatBDT(Math.max(0, SHOP.freeDeliveryThreshold - subtotal))}</strong>{' '}
              more for free delivery.
            </div>
          )}

          <Button asChild fullWidth size="lg" className="mt-5">
            <Link to="/checkout">Checkout · COD</Link>
          </Button>

          <div className="mt-4 space-y-2 text-xs text-ink-soft">
            <p className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-leaf-500" /> Delivery in 2–4 days nationwide
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-leaf-500" /> Pay in cash when it
              arrives
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}