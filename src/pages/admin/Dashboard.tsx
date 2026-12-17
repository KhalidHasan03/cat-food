import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  BadgeIndianRupee,
  ClipboardList,
  Package,
} from 'lucide-react'
import { useAdminOrders } from '@/hooks/useAdmin'
import { useProducts } from '@/hooks/useCatalog'
import { formatBDT, formatNumber } from '@/lib/format'
import { formatDateTime, cn } from '@/lib/utils'

export function AdminDashboardPage() {
  const { data: orders, isLoading: ordersLoading } = useAdminOrders()
  const { data: products } = useProducts()

  const activeOrders = orders ?? []
  const pending = activeOrders.filter((o) => o.status === 'pending').length
  const revenue = activeOrders
    .filter((o) => o.status !== 'cancelled')
    .reduce((s, o) => s + o.total, 0)
  const lowStock = (products ?? []).filter(
    (p) => p.is_active && p.stock <= 8,
  )

  const stats = [
    {
      label: 'Total orders',
      value: activeOrders.length.toString(),
      icon: ClipboardList,
      tone: 'bg-meadow-50 text-meadow-600',
    },
    {
      label: 'Pending confirmation',
      value: pending.toString(),
      icon: AlertTriangle,
      tone: 'bg-paw-200/70 text-paw-500',
    },
    {
      label: 'Revenue (non-cancelled)',
      value: formatBDT(revenue),
      icon: BadgeIndianRupee,
      tone: 'bg-leaf-100 text-leaf-600',
    },
    {
      label: 'Low stock products',
      value: lowStock.length.toString(),
      icon: Package,
      tone: 'bg-[#fbe4e0] text-[#98382e]',
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold text-meadow-700">Dashboard</h1>
        <p className="mt-1 text-sm text-ink-soft">
          A quick pulse on your Meadow &amp; Paw store.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-3xl border border-sand bg-white p-5"
          >
            <span
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-2xl',
                s.tone,
              )}
            >
              <s.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-2xl font-semibold text-meadow-700">
              {s.value}
            </p>
            <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-ink-soft">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-sand bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-meadow-700">
              Recent orders
            </h2>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1 text-sm font-semibold text-meadow-600 hover:text-meadow-800"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {ordersLoading ? (
            <p className="py-6 text-sm text-ink-soft">Loading…</p>
          ) : activeOrders.length === 0 ? (
            <p className="py-6 text-sm text-ink-soft">
              No orders yet — they will appear here.
            </p>
          ) : (
            <ul className="divide-y divide-sand">
              {activeOrders.slice(0, 5).map((o) => (
                <li key={o.id}>
                  <Link
                    to={`/admin/orders/${o.id}`}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {o.customer_name}
                      </p>
                      <p className="text-xs text-ink-soft">
                        #{o.order_number} · {formatDateTime(o.created_at)}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-meadow-700">
                      {formatBDT(o.total)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-3xl border border-sand bg-white p-5 sm:p-6">
          <h2 className="mb-4 font-display text-lg font-semibold text-meadow-700">
            Low stock alerts
          </h2>
          {lowStock.length === 0 ? (
            <p className="py-6 text-sm text-ink-soft">Everything is well stocked. </p>
          ) : (
            <ul className="divide-y divide-sand">
              {lowStock.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{p.name}</p>
                    <p className="text-xs text-ink-soft">{formatNumber(p.stock)} in stock</p>
                  </div>
                  <Link
                    to={`/admin/products/${p.id}`}
                    className="shrink-0 text-sm font-semibold text-meadow-600 hover:text-meadow-800"
                  >
                    Restock
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}