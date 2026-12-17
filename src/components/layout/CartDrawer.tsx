import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useCartStore, useCartSubtotal } from '@/store/cart'
import { useUIStore } from '@/store/ui'
import { isFreeDelivery, deliveryFeeFor, SHOP } from '@/lib/constants'
import { formatBDT } from '@/lib/format'

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useUIStore()
  const items = useCartStore((s) => s.items)
  const { remove, updateQuantity, clear } = useCartStore()
  const subtotal = useCartSubtotal()

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <button
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-sand px-5 py-4">
              <h2 className="font-display text-xl font-semibold text-meadow-700">
                Your Cart
                <span className="ml-2 text-sm font-normal text-ink-soft">
                  ({items.length} {items.length === 1 ? 'item' : 'items'})
                </span>
              </h2>
              <div className="flex items-center gap-1">
                {items.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={clear}>
                    Clear
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close cart"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-meadow-50 text-meadow-400">
                  <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="font-display text-lg font-semibold">Your cart is empty</p>
                <p className="text-sm text-ink-soft">
                  Fill it with something delicious for your feline friend.
                </p>
                <Button asChild onClick={() => setCartOpen(false)}>
                  <Link to="/shop">Browse the shop</Link>
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-sand overflow-y-auto px-5">
                  {items.map((item) => (
                    <li key={item.product_id} className="flex gap-3 py-4">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-sand"
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <ShoppingBag className="m-auto mt-6 h-8 w-8 text-meadow-300" />
                        )}
                      </Link>
                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={() => setCartOpen(false)}
                            className="line-clamp-2 text-sm font-semibold text-ink hover:text-meadow-600"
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
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-sand bg-white">
                            <button
                              onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-8 w-8 items-center justify-center text-ink-soft hover:text-meadow-700"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-sm font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                              disabled={item.quantity >= item.stock}
                              aria-label="Increase quantity"
                              className="flex h-8 w-8 items-center justify-center text-ink-soft hover:text-meadow-700 disabled:opacity-40"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-meadow-700">
                            {formatBDT(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-sand px-5 py-4">
                  {!isFreeDelivery(subtotal) && (
                    <div className="mb-3 rounded-2xl bg-leaf-100 p-3 text-xs font-medium text-meadow-800">
                      Add {formatBDT(SHOP.freeDeliveryThreshold - subtotal)} more to get
                      free delivery.
                    </div>
                  )}
                  <div className="flex justify-between text-sm text-ink-soft">
                    <span>Subtotal</span>
                    <span className="font-semibold text-ink">{formatBDT(subtotal)}</span>
                  </div>
                  <div className="mt-1 flex justify-between text-sm text-ink-soft">
                    <span>Delivery</span>
                    <span className="font-semibold text-ink">
                      {deliveryFeeFor(subtotal) === 0 ? 'Free' : formatBDT(deliveryFeeFor(subtotal))}
                    </span>
                  </div>
                  <div className="mt-3 flex justify-between border-t border-dashed border-sand pt-3 text-base font-bold text-meadow-700">
                    <span>Total</span>
                    <span>{formatBDT(subtotal + deliveryFeeFor(subtotal))}</span>
                  </div>
                  <Button
                    asChild
                    fullWidth
                    size="lg"
                    className="mt-4"
                    onClick={() => setCartOpen(false)}
                  >
                    <Link to="/checkout">Checkout · Cash on Delivery</Link>
                  </Button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}