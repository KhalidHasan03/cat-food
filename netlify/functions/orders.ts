import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'
import { sendNewOrderNotifications } from './_lib/notify'

const itemSchema = z.object({
  product_id: z.string().min(1),
  product_name: z.string().min(1).max(200),
  unit_price: z.number().nonnegative(),
  quantity: z.number().int().positive().max(99),
})

const orderSchema = z.object({
  name: z.string().min(2).max(80),
  phone: z.string().regex(/^(\+?88)?01[3-9]\d{8}$/, 'Invalid Bangladeshi phone number'),
  email: z.union([z.literal(''), z.string().email().max(120)]).optional(),
  address: z.string().min(8).max(300),
  city: z.string().min(1).max(40),
  notes: z.string().max(500).optional(),
  items: z.array(itemSchema).min(1).max(50),
  delivery_fee: z.number().nonnegative(),
})

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function makeOrderNumber() {
  const d = new Date()
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
    d.getDate(),
  ).padStart(2, '0')}`
  const rand = Math.floor(10000 + Math.random() * 89999)
  return `MDW-${ymd}-${rand}`
}

export default async (req: Request) => {
  if (req.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed' }, 405)
  }

  const raw = (await req.json().catch(() => null)) as unknown
  const parsed = orderSchema.safeParse(raw)
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? 'Invalid order'
    return json({ ok: false, error: first }, 400)
  }

  const input = parsed.data
  const subtotal = input.items.reduce((s, i) => s + i.unit_price * i.quantity, 0)
  const total = subtotal + input.delivery_fee
  const order_number = makeOrderNumber()

  const items = input.items.map((i) => ({
    product_id: i.product_id,
    product_name: i.product_name,
    unit_price: i.unit_price,
    quantity: i.quantity,
    line_total: i.unit_price * i.quantity,
  }))

  let orderId: string | null = null

  // Insert into Supabase when configured (production behaviour).
  const url = process.env.SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (url && serviceKey) {
    const supabase = createClient(url, serviceKey, { auth: { persistSession: false } })
    const { data, error } = await supabase
      .from('orders')
      .insert({
        order_number,
        customer_name: input.name,
        phone: input.phone,
        email: input.email || null,
        address: input.address,
        city: input.city,
        notes: input.notes || null,
        subtotal,
        delivery_fee: input.delivery_fee,
        total,
        status: 'pending',
        payment_method: 'cod',
      })
      .select('id')
      .single()

    if (error) {
      return json({ ok: false, error: `Could not save order: ${error.message}` }, 500)
    }
    orderId = data.id

    const { error: itemsError } = await supabase.from('order_items').insert(
      items.map((i) => ({ ...i, order_id: orderId })),
    )
    if (itemsError) {
      return json(
        { ok: false, error: `Could not save order items: ${itemsError.message}` },
        500,
      )
    }
  }

  const notifyOrder = {
    order_number,
    customer_name: input.name,
    phone: input.phone,
    email: input.email || undefined,
    city: input.city,
    address: input.address,
    notes: input.notes || undefined,
    subtotal,
    delivery_fee: input.delivery_fee,
    total,
    items,
  }

  // Notifications are best-effort — never fail the order because of them.
  await sendNewOrderNotifications(notifyOrder)

  return json({ ok: true, order_number, order_id: orderId })
}
