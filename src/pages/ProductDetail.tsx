import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Check,
  ChevronRight,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { useProduct, useProducts } from '@/hooks/useCatalog'
import { ProductCard } from '@/components/product/ProductCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { useCartStore } from '@/store/cart'
import { useUIStore } from '@/store/ui'
import { formatBDT } from '@/lib/format'
import { useSEO } from '@/lib/seo'
import type { Product } from '@/types'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: product, isLoading } = useProduct(slug)
  useSEO({
    title: product?.name,
    description: product?.description ?? undefined,
    path: product ? `/product/${product.slug}` : undefined,
  })

  if (isLoading) {
    return (
      <div className="container-page grid gap-10 py-10 sm:py-14 lg:grid-cols-2">
        <Skeleton className="aspect-square" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-12 w-40" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-page py-24 text-center">
        <p className="font-display text-2xl font-semibold text-meadow-700">
          Product not found
        </p>
        <p className="mt-2 text-ink-soft">It may have been removed from the shelf.</p>
        <Button asChild className="mt-6">
          <Link to="/shop">Back to shop</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <Breadcrumbs name={product.name} />
      <Detail product={product} />
      <RelatedProducts categoryId={product.category_id} excludeId={product.id} />
    </>
  )
}

function Breadcrumbs({ name }: { name: string }) {
  return (
    <nav aria-label="Breadcrumb" className="container-page pt-6">
      <ol className="flex items-center gap-1.5 text-sm text-ink-soft">
        <li>
          <Link to="/" className="hover:text-meadow-600">
            Home
          </Link>
        </li>
        <li>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </li>
        <li>
          <Link to="/shop" className="hover:text-meadow-600">
            Shop
          </Link>
        </li>
        <li>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </li>
        <li className="max-w-48 truncate font-semibold text-meadow-700">{name}</li>
      </ol>
    </nav>
  )
}

function Detail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const add = useCartStore((s) => s.add)
  const showToast = useUIStore((s) => s.showToast)

  const images = product.images.length > 0 ? product.images : ['/images/products/dry.svg']
  const onSale = product.compare_at_price != null && product.compare_at_price > product.price
  const outOfStock = product.stock <= 0

  const handleAdd = () => {
    add(product, quantity)
    showToast(`${product.name} added to cart`)
  }

  return (
    <section className="container-page grid gap-10 py-8 sm:py-10 lg:grid-cols-2 lg:gap-14">
      <div>
        <div className="overflow-hidden rounded-4xl border border-sand bg-sand">
          <img
            src={images[Math.min(activeImage, images.length - 1)]}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>
        {images.length > 1 && (
          <div className="mt-4 flex gap-3">
            {images.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={
                  'h-20 w-20 overflow-hidden rounded-2xl border-2 transition-colors ' +
                  (i === activeImage ? 'border-meadow-600' : 'border-transparent')
                }
                aria-label={`View image ${i + 1}`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lg:py-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="leaf">{product.category?.name ?? 'Meadow & Paw'}</Badge>
          {onSale && <Badge tone="paw">Sale</Badge>}
          {outOfStock && <Badge tone="danger">Out of stock</Badge>}
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold text-balance text-meadow-700 sm:text-4xl">
          {product.name}
        </h1>

        <div className="mt-5 flex items-end gap-3">
          <span className="text-4xl font-bold text-meadow-700">
            {formatBDT(product.price)}
          </span>
          {onSale && (
            <span className="pb-1 text-lg text-ink-soft line-through">
              {formatBDT(product.compare_at_price ?? 0)}
            </span>
          )}
        </div>

        <p className="mt-5 leading-relaxed text-ink-soft">{product.description}</p>

        <ul className="mt-6 space-y-2.5">
          {[
            '100% vet-approved ingredients',
            'Honestly priced, no hidden costs',
            'Cash on delivery — pay when it arrives',
          ].map((line) => (
            <li key={line} className="flex items-center gap-2.5 text-sm font-medium text-ink">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-leaf-100 text-leaf-600">
                <Check className="h-3 w-3" aria-hidden="true" />
              </span>
              {line}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center rounded-full border-2 border-sand bg-white">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-12 w-12 items-center justify-center text-ink-soft hover:text-meadow-700"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center font-bold">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
              aria-label="Increase quantity"
              className="flex h-12 w-12 items-center justify-center text-ink-soft hover:text-meadow-700"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <Button
            size="lg"
            onClick={handleAdd}
            disabled={outOfStock || product.stock < quantity}
            className="flex-1 sm:flex-none"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {outOfStock ? 'Out of stock' : 'Add to cart'}
          </Button>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { icon: Truck, label: '2–4 day delivery' },
            { icon: ShieldCheck, label: 'Pay on delivery' },
            { icon: Leaf, label: 'Vet approved' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2.5 rounded-2xl bg-white p-3 text-sm font-semibold text-meadow-700"
            >
              <item.icon className="h-5 w-5 text-leaf-500" aria-hidden="true" />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function RelatedProducts({ categoryId, excludeId }: { categoryId: string | null; excludeId: string }) {
  const { data: products } = useProducts()
  const related = (products ?? [])
    .filter((p) => p.id !== excludeId && (categoryId ? p.category_id === categoryId : true))
    .slice(0, 4)

  if (related.length === 0) return null

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-white py-14 sm:py-16"
    >
      <div className="container-page">
        <h2 className="mb-8 font-display text-2xl font-semibold text-meadow-700">
          You may also like
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </motion.section>
  )
}