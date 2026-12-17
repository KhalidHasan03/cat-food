import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, ShoppingBag } from 'lucide-react'
import type { Product } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { useCartStore } from '@/store/cart'
import { useUIStore } from '@/store/ui'
import { formatBDT } from '@/lib/format'
import { cn } from '@/lib/utils'

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add)
  const setCartOpen = useUIStore((s) => s.setCartOpen)
  const showToast = useUIStore((s) => s.showToast)
  const [added, setAdded] = useState(false)

  const onSale =
    product.compare_at_price != null && product.compare_at_price > product.price
  const outOfStock = product.stock <= 0

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    if (outOfStock) return
    add(product, 1)
    setAdded(true)
    showToast(`${product.name} added to cart`)
    setCartOpen(true)
    setTimeout(() => setAdded(false), 900)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-meadow-600/10"
    >
      <Link
        to={`/product/${product.slug}`}
        className="flex h-full flex-col"
        aria-label={product.name}
      >
        <div className="relative aspect-square overflow-hidden bg-sand">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-meadow-300">
              <ShoppingBag className="h-12 w-12" />
            </div>
          )}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {onSale && <Badge tone="paw">Sale</Badge>}
            {product.stock > 0 && product.stock <= 8 && (
              <Badge tone="danger">Only {product.stock} left</Badge>
            )}
          </div>
          {outOfStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-ink/40 backdrop-blur-[2px]">
              <Badge tone="ink">Out of stock</Badge>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-leaf-600">
            {product.category?.name ?? 'Meadow & Paw'}
          </p>
          <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug text-ink">
            {product.name}
          </h3>
          <div className="mt-auto flex items-end justify-between pt-2">
            <div className="flex flex-col">
              <span className="text-lg font-bold text-meadow-700">
                {formatBDT(product.price)}
              </span>
              {onSale && (
                <span className="text-xs text-ink-soft/60 line-through">
                  {formatBDT(product.compare_at_price ?? 0)}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleAdd}
              disabled={outOfStock}
              aria-label={outOfStock ? `${product.name} is out of stock` : `Add ${product.name} to cart`}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full transition-all',
                added
                  ? 'bg-meadow-600 text-cream'
                  : 'bg-meadow-50 text-meadow-700 hover:bg-meadow-600 hover:text-cream',
                outOfStock && 'cursor-not-allowed opacity-40',
              )}
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-sand bg-white">
      <Skeleton className="aspect-square rounded-none" />
      <div className="space-y-2.5 p-4">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-5 w-1/3" />
      </div>
    </div>
  )
}