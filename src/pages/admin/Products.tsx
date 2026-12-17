import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { useProducts } from '@/hooks/useCatalog'
import { deleteProduct } from '@/hooks/useAdmin'
import { useInvalidateCatalog } from '@/hooks/useAdmin'
import { useUIStore } from '@/store/ui'
import { formatBDT } from '@/lib/format'

export function AdminProductsPage() {
  const { data: products, isLoading } = useProducts(true)
  const invalidate = useInvalidateCatalog()
  const showToast = useUIStore((s) => s.showToast)
  const [confirming, setConfirming] = useState<string | null>(null)

  const handleDelete = async (id: string, name: string) => {
    try {
      await deleteProduct(id)
      showToast(`${name} deleted`)
      await invalidate()
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Could not delete product',
        'error',
      )
    } finally {
      setConfirming(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-meadow-700">Products</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {products?.length ?? 0} products in your catalog.
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/products/new">
            <Plus className="h-4 w-4" /> Add product
          </Link>
        </Button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-sand bg-white">
        {isLoading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : (products ?? []).length === 0 ? (
          <p className="p-10 text-center text-sm text-ink-soft">
            No products yet. Press “Add product” to create your first one.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-sand text-xs uppercase tracking-wide text-ink-soft">
                  <th className="px-5 py-3 font-semibold">Product</th>
                  <th className="px-5 py-3 font-semibold">Price</th>
                  <th className="px-5 py-3 font-semibold">Stock</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-sand">
                {(products ?? []).map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-meadow-50/50">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0] ?? '/images/products/dry.svg'}
                          alt=""
                          className="h-11 w-11 rounded-xl bg-sand object-cover"
                        />
                        <span className="max-w-56 truncate font-semibold text-ink">
                          {p.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-bold text-meadow-700">
                      {formatBDT(p.price)}
                      {p.compare_at_price && (
                        <span className="ml-2 text-xs font-normal text-ink-soft line-through">
                          {formatBDT(p.compare_at_price)}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <Badge tone={p.stock <= 8 ? 'danger' : 'leaf'}>
                        {p.stock} left
                      </Badge>
                    </td>
                    <td className="px-5 py-3">
                      <Badge tone={p.is_active ? 'leaf' : 'ink'}>
                        {p.is_active ? 'Active' : 'Hidden'}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button asChild variant="ghost" size="sm">
                          <Link to={`/admin/products/${p.id}`}>
                            <Pencil className="h-4 w-4" /> Edit
                          </Link>
                        </Button>
                        {confirming === p.id ? (
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => handleDelete(p.id, p.name)}
                          >
                            Confirm
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setConfirming(p.id)}
                            aria-label={`Delete ${p.name}`}
                          >
                            <Trash2 className="h-4 w-4 text-[#b4463a]" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
