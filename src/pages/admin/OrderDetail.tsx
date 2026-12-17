import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useAdminOrder, updateOrderStatus } from '@/hooks/useAdmin'
import { useUIStore } from '@/store/ui'
import { formatBDT } from '@/lib/format'
import { formatDateTime, cn } from '@/lib/utils'
import { ORDER_STATUSES } from '@/types'
import type { OrderStatus } from '@/types'

const statusTone: Record<OrderStatus, 'leaf' | 'paw' | 'ink' | 'cream' | 'danger'> = {
  pending: 'paw',
  confirmed: 'leaf',
  shipped: 'ink',
  delivered: 'cream',
  cancelled: 'danger',
}

export function AdminOrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: order, isLoading } = useAdminOrder(id)
  const queryClient = useQueryClient()
  const showToast = useUIStore((s) => s.showToast)
  const [saving, setSaving] = useState(false)

  const changeStatus = async (status: OrderStatus) => {
    if (!order) return
    setSaving(true)
    try {
      await updateOrderStatus(order.id, status)
      showToast('Order status updated')
      queryClient.invalidateQueries({ queryKey: ['admin-order', order.id] })
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] })
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Could not update status',
        'error',
      )
    } finally {
      setSaving(false)
    }
  }

  if (isLoading) return <p className="text-sm text-ink-soft">Loading order…</p>
  if (!order) {
    return (
      <div className="py-10 text-center">
        <p className="font-display text-lg font-semibold text-meadow-700">
          Order not found
        </p>
        <Button asChild className="mt-4" variant="outline">
          <Link to="/admin/orders">
            <ArrowLeft className="h-4 w-4" /> Back to orders
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1 text-sm font-semibold text-meadow-600 hover:text-meadow-800"
          >
            <ArrowLeft className="h-4 w-4" /> All orders
          </Link>
          <h1 className="mt-1 font-display text-3xl font-semibold text-meadow-700">
            Order #{order.order_number}
          </h1>
          <p className="text-sm text-ink-soft">{formatDateTime(order.created_at)}</p>
        </div>
        <Badge tone={statusTone[order.status]}>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </Badge>
      </div>

      <div className="rounded-3xl border border-sand bg-white p-6">
        <h2 className="font-display text-lg font-semibold text-meadow-700">
          Update status
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ORDER_STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => changeStatus(s)}
              disabled={saving || order.status === s}
              className={cn(
                'rounded-full border-2 px-4 py-1.5 text-sm font-semibold capitalize transition-colors',
                order.status === s
                  ? 'border-meadow-600 bg-meadow-600 text-cream'
                  : 'border-sand hover:border-meadow-300 hover:text-meadow-700',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <section className="rounded-3xl border border-sand bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-meadow-700">
            Customer
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">Name</dt>
              <dd className="font-semibold">{order.customer_name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">Phone</dt>
              <dd className="font-semibold">{order.phone}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">Email</dt>
              <dd className="font-semibold">{order.email || '—'}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">City</dt>
              <dd className="font-semibold">{order.city}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">Address</dt>
              <dd className="max-w-48 text-right">{order.address}</dd>
            </div>
            {order.notes && (
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">Notes</dt>
                <dd className="max-w-48 text-right">{order.notes}</dd>
              </div>
            )}
          </dl>
          <div className="mt-5 flex gap-2">
            <Button asChild size="sm" variant="outline">
              <a href={`tel:${order.phone}`}>
                <Phone className="h-4 w-4" /> Call
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a
                href={`https://wa.me/${order.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </Button>
          </div>
        </section>

        <section className="rounded-3xl border border-sand bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-meadow-700">Items</h2>
          <ul className="mt-3 divide-y divide-sand text-sm">
            {(order.items ?? []).map((item) => (
              <li key={item.id} className="flex justify-between gap-3 py-2.5">
                <span className="text-ink">
                  {item.product_name}
                  <span className="text-ink-soft"> × {item.quantity}</span>
                </span>
                <span className="shrink-0 font-semibold">
                  {formatBDT(item.line_total)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-3 space-y-2 border-t border-dashed border-sand pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd className="font-semibold">{formatBDT(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Delivery</dt>
              <dd className="font-semibold">{formatBDT(order.delivery_fee)}</dd>
            </div>
            <div className="flex justify-between font-bold text-meadow-700">
              <dt>Total (COD)</dt>
              <dd>{formatBDT(order.total)}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  )
}