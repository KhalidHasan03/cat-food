import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { useCategories, useProducts } from '@/hooks/useCatalog'
import { ProductCard, ProductCardSkeleton } from '@/components/product/ProductCard'
import { Badge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Field'
import { useSEO } from '@/lib/seo'
import type { Product } from '@/types'
import { cn } from '@/lib/utils'

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
]

export function ShopPage() {
  useSEO({
    title: 'Shop',
    description:
      'Browse our full range of premium cat food — dry, wet, treats, kitten formulas and health care.',
    path: '/shop',
  })
  const [params, setParams] = useSearchParams()
  const { data: products, isLoading } = useProducts()
  const { data: categories } = useCategories()

  const activeCategory = params.get('category') ?? 'all'
  const search = params.get('search') ?? ''
  const [sort, setSort] = useState('featured')

  const setCategory = (slug: string) => {
    const next = new URLSearchParams(params)
    if (slug === 'all') next.delete('category')
    else next.set('category', slug)
    if (next.get('search')) next.delete('search')
    setParams(next)
  }

  const applySearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const next = new URLSearchParams(params)
    const name = (e.currentTarget.elements.namedItem('q') as HTMLInputElement).value.trim()
    if (name) next.set('search', name)
    else next.delete('search')
    setParams(next)
  }

  const filtered = useMemo(() => {
    const list: Product[] = products ?? []
    const term = search.toLowerCase().trim()
    let result = term
      ? list.filter(
          (p) =>
            p.name.toLowerCase().includes(term) ||
            (p.description ?? '').toLowerCase().includes(term) ||
            p.tags.some((t) => t.toLowerCase().includes(term)),
        )
      : list
    if (activeCategory !== 'all') {
      const cat = categories?.find((c) => c.slug === activeCategory)
      result = result.filter((p) => p.category_id === (cat?.id ?? activeCategory) || p.category?.slug === activeCategory)
    }
    switch (sort) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price)
        break
      case 'name':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        result = [...result].sort(
          (a, b) => Number(Boolean(b.tags.includes('best-seller'))) - Number(Boolean(a.tags.includes('best-seller'))),
        )
    }
    return result
  }, [products, search, activeCategory, categories, sort])

  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="container-page py-10 sm:py-14">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-leaf-600">
          The pantry
        </p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-meadow-700 sm:text-5xl">
          {search ? `Results for “${search}”` : 'Shop & discover'}
        </h1>
        <p className="mt-2 text-ink-soft">
          {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
        </p>
      </header>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <form
          onSubmit={applySearch}
          className="flex w-full max-w-sm items-center gap-2"
          role="search"
        >
          <input
            key={search}
            name="q"
            defaultValue={search}
            placeholder="Search the pantry…"
            aria-label="Search products"
            className="h-11 w-full rounded-full border-2 border-sand bg-white px-5 text-sm outline-none transition-colors focus:border-meadow-400"
          />
        </form>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors',
              showFilters
                ? 'border-meadow-500 bg-meadow-600 text-cream'
                : 'border-sand bg-white text-ink hover:border-meadow-300',
            )}
            aria-expanded={showFilters}
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
            className="h-11 w-44"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div
        className={cn(
          'mb-6 flex flex-wrap gap-2 transition-opacity',
          !showFilters && 'hidden',
        )}
      >
        <CategoryChip active={activeCategory === 'all'} onClick={() => setCategory('all')}>
          All
        </CategoryChip>
        {(categories ?? []).map((c) => (
          <CategoryChip
            key={c.id}
            active={activeCategory === c.slug}
            onClick={() => setCategory(c.slug)}
          >
            {c.name}
          </CategoryChip>
        ))}
      </div>

      {(activeCategory !== 'all' || search) && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <Badge tone="leaf" className="normal-case tracking-normal">
            {search ? `Search: ${search}` : categories?.find((c) => c.slug === activeCategory)?.name ?? activeCategory}
          </Badge>
          <button
            onClick={() => {
              const next = new URLSearchParams()
              setParams(next)
              setSort('featured')
            }}
            className="inline-flex items-center gap-1 text-sm font-semibold text-meadow-600 hover:text-meadow-800"
          >
            <X className="h-3.5 w-3.5" /> Clear filters
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-meadow-200 bg-white p-14 text-center">
          <p className="font-display text-xl font-semibold text-meadow-700">
            No treats found
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Try a different search term or category — the good stuff is in here somewhere.
          </p>
          <button
            onClick={() => {
              setParams(new URLSearchParams())
              setSort('featured')
            }}
            className="mt-5 font-semibold text-meadow-600 underline-offset-4 hover:underline"
          >
            Show everything
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}

function CategoryChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors',
        active
          ? 'border-meadow-600 bg-meadow-600 text-cream'
          : 'border-sand bg-white text-ink-soft hover:border-meadow-300 hover:text-meadow-700',
      )}
    >
      {children}
    </button>
  )
}