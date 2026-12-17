import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Phone, ChevronRight } from 'lucide-react'
import { useAdminOrders } from '@/hooks/useAdmin'
import { Badge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Field'
import { formatBDT } from '@/lib/format'
import { formatDateTime } from '@/lib/utils'
import { ORDER_STATUSES } from '@/types'
import type { OrderStatus } from '@/types'

const statusTone: Record<OrderStatus, 'leaf' | 'paw' | 'ink' | 'cream' | 'danger'> = {
  pending: 'paw',
  confirmed: 'leaf',
  shipped: 'ink',
  delivered: 'cream',
  cancelled: 'danger',
}

export function AdminOrdersPage() {
  const { data: orders, isLoading } = useAdminOrders()
  const [filter, setFilter] = useState<'all' | OrderStatus>('all')

  const filtered = useMemo(() => {
    const list = orders ?? []
    return filter === 'all' ? list : list.filter((o) => o.status === filter)
  }, [orders, filter])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-meadow-700">Orders</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {filtered.length} {filtered.length === 1 ? 'order' : 'orders'}
          </p>
        </div>
        <Select
          value={filter}
          onChange={(e) => setFilter(e.target.value as 'all' | OrderStatus)}
          aria-label="Filter orders by status"
          className="w-44"
        >
          <option value="all">All statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </Select>
      </div>

      <div className="overflow-hidden rounded-3xl border border-sand bg-white">
        {isLoading ? (
          <p className="p-6 text-sm text-ink-soft">Loading orders…</p>
        ) : filtered.length === 0 ? (
          <p className="p-10 text-center text-sm text-ink-soft">
            No orders{filter !== 'all' ? ` with status “${filter}”` : ''} yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-sand text-xs uppercase tracking-wide text-ink-soft">
                  <th className="px-5 py-3 font-semibold">Order</th>
                  <th className="px-5 py-3 font-semibold">Customer</th>
                  <th className="px-5 py-3 font-semibold">Placed</th>
                  <th className="px-5 py-3 font-semibold">Total</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-sand">
                {filtered.map((o) => (
                  <tr key={o.id} className="transition-colors hover:bg-meadow-50/50">
                    <td className="px-5 py-3 font-semibold text-meadow-700">
                      #{o.order_number}
                    </td>
                    <td className="px-5 py-3">
                      <p className="font-semibold text-ink">{o.customer_name}</p>
                      <p className="text-xs text-ink-soft">{o.phone}</p>
                    </td>
                    <td className="px-5 py-3 text-ink-soft">
                      {formatDateTime(o.created_at)}
                    </td>
                    <td className="px-5 py-3 font-bold text-meadow-700">
                      {formatBDT(o.total)}
                    </td>
                    <td className="px-5 py-3">
                      <Badge tone={statusTone[o.status]}>
                        {o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={`tel:${o.phone}`}
                          aria-label={`Call ${o.customer_name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-meadow-50 text-meadow-600 hover:bg-meadow-100"
                        >
                          <Phone className="h-4 w-4" />
                        </a>
                        <a
                          href={`https://wa.me/${o.phone.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${o.customer_name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-100 text-leaf-600 hover:bg-leaf-100/70"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </a>
                        <Link
                          to={`/admin/orders/${o.id}`}
                          aria-label={`Open order ${o.order_number}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-sand text-ink-soft hover:border-meadow-300 hover:text-meadow-700"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Link>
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