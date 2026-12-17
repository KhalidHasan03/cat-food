import { Resend } from 'resend'
import Twilio from 'twilio'

type OrderPayload = {
  order_number: string
  customer_name: string
  phone: string
  email?: string
  city: string
  address: string
  notes?: string
  subtotal: number
  delivery_fee: number
  total: number
  items: Array<{ product_name: string; quantity: number; unit_price: number; line_total: number }>
}

function formatBDT(amount: number) {
  return `৳${Math.round(amount).toLocaleString('en-BD')}`
}

function lineItemsHtml(items: OrderPayload['items']) {
  return items
    .map(
      (i) =>
        `<tr><td style="padding:8px 0;border-bottom:1px solid #e6e0d4">${i.product_name} × ${i.quantity}</td><td style="padding:8px 0;border-bottom:1px solid #e6e0d4;text-align:right">${formatBDT(i.line_total)}</td></tr>`,
    )
    .join('')
}

export async function sendOrderEmail(order: OrderPayload) {
  if (!process.env.RESEND_API_KEY || !process.env.OWNER_EMAIL) return
  const resend = new Resend(process.env.RESEND_API_KEY)
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;color:#2b2b2b">
      <h2 style="color:#3f6b4e">New COD order — #${order.order_number}</h2>
      <p>A new order was placed on Meadow &amp; Paw.</p>
      <table style="width:100%;border-collapse:collapse">
        ${lineItemsHtml(order.items)}
        <tr>
          <td style="padding:8px 0"><strong>Subtotal</strong></td>
          <td style="text-align:right"><strong>${formatBDT(order.subtotal)}</strong></td>
        </tr>
        <tr>
          <td style="padding:8px 0">Delivery</td>
          <td style="text-align:right">${formatBDT(order.delivery_fee)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0"><strong>Total (COD)</strong></td>
          <td style="text-align:right;font-size:18px"><strong>${formatBDT(order.total)}</strong></td>
        </tr>
      </table>
      <h3 style="color:#3f6b4e">Customer</h3>
      <p style="line-height:1.6">
        <strong>${order.customer_name}</strong><br/>
        Phone: ${order.phone}<br/>
        ${order.email ? `Email: ${order.email}<br/>` : ''}
        ${order.city} — ${order.address}<br/>
        ${order.notes ? `Notes: ${order.notes}<br/>` : ''}
      </p>
      <p style="color:#5b5b5b;font-size:13px">Confirm the order and reply by WhatsApp or phone to arrange delivery.</p>
    </div>`
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? 'Meadow & Paw <onboarding@resend.dev>',
    to: [process.env.OWNER_EMAIL],
    subject: `🐾 New order #${order.order_number} — ${formatBDT(order.total)}`,
    html,
  })
}

export async function sendOrderWhatsApp(order: OrderPayload) {
  const sid = process.env.TWILIO_ACCOUNT_SID
  const token = process.env.TWILIO_AUTH_TOKEN
  const from = process.env.TWILIO_WHATSAPP_FROM
  const to = process.env.OWNER_WHATSAPP
  if (!sid || !token || !from || !to) return

  const client = Twilio(sid, token)
  const itemLines = order.items
    .map((i) => `${i.product_name} x${i.quantity} = ${formatBDT(i.line_total)}`)
    .join('\n')

  const body = [
    `🐾 NEW COD ORDER #${order.order_number}`,
    `Total: ${formatBDT(order.total)}`,
    '',
    itemLines,
    '',
    `${order.customer_name} | ${order.phone}`,
    `${order.city} — ${order.address}`,
    order.notes ? `Notes: ${order.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  await client.messages.create({ from, to, body })
}

export async function sendNewOrderNotifications(order: OrderPayload) {
  const results = await Promise.allSettled([
    sendOrderEmail(order),
    sendOrderWhatsApp(order),
  ])
  return results.map((r) => r.status === 'fulfilled')
}

export async function sendContactEmail(input: {
  name: string
  email: string
  subject: string
  message: string
}) {
  if (!process.env.RESEND_API_KEY || !process.env.OWNER_EMAIL) return
  const resend = new Resend(process.env.RESEND_API_KEY)
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? 'Meadow & Paw <onboarding@resend.dev>',
    to: [process.env.OWNER_EMAIL],
    replyTo: input.email,
    subject: `📩 Website message: ${input.subject}`,
    text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
  })
}