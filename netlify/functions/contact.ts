import { z } from 'zod'
import { sendContactEmail } from './_lib/notify'

const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(120),
  subject: z.string().min(3).max(120),
  message: z.string().min(10).max(2000),
})

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export default async (req: Request) => {
  if (req.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed' }, 405)
  }

  const raw = (await req.json().catch(() => null)) as unknown
  const parsed = contactSchema.safeParse(raw)
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? 'Invalid message'
    return json({ ok: false, error: first }, 400)
  }

  try {
    await sendContactEmail(parsed.data)
    return json({ ok: true })
  } catch {
    return json(
      { ok: false, error: 'Could not send your message. Please try again.' },
      500,
    )
  }
}