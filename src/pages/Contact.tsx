import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { FieldError, FieldLabel, Input, Textarea } from '@/components/ui/Field'
import { useUIStore } from '@/store/ui'
import { contactSchema } from '@/lib/validation'
import type { ContactValues } from '@/lib/validation'
import { SITE } from '@/lib/constants'
import { useSEO } from '@/lib/seo'

export function ContactPage() {
  useSEO({
    title: 'Contact',
    description: 'Get in touch with Meadow & Paw — order help, feeding advice or just cat chat.',
    path: '/contact',
  })
  const showToast = useUIStore((s) => s.showToast)
  const [sending, setSending] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) })

  const onSubmit = async (values: ContactValues) => {
    try {
      setSending(true)
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const payload = (await res.json()) as { ok: boolean; error?: string }
      if (!res.ok || !payload.ok) {
        throw new Error(payload.error ?? 'Could not send your message')
      }
      reset()
      showToast('Message sent — we will get back to you soon')
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Could not send your message. Try again.',
        'error',
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-leaf-600">
          Contact us
        </p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-meadow-700">
          We'd love to hear from you
        </h1>
        <p className="mt-3 max-w-md leading-relaxed text-ink-soft">
          Questions about an order, feeding advice, or just want to talk cats? Message us
          and a real person will reply within one business day.
        </p>

        <div className="mt-8 space-y-4">
          <a
            href={`tel:${SITE.supportPhone}`}
            className="flex items-center gap-4 rounded-3xl border border-sand bg-white p-5 transition-shadow hover:shadow-md"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-meadow-50 text-meadow-600">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold">Call us</span>
              <span className="block text-sm text-ink-soft">{SITE.supportPhone}</span>
            </span>
          </a>
          <a
            href={`https://wa.me/${SITE.supportWhatsApp.replace('+', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-3xl border border-sand bg-white p-5 transition-shadow hover:shadow-md"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-leaf-100 text-leaf-600">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold">WhatsApp</span>
              <span className="block text-sm text-ink-soft">Fastest response</span>
            </span>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="flex items-center gap-4 rounded-3xl border border-sand bg-white p-5 transition-shadow hover:shadow-md"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-paw-200 text-paw-500">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold">Email</span>
              <span className="block text-sm text-ink-soft">{SITE.email}</span>
            </span>
          </a>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="h-fit rounded-4xl border border-sand bg-white p-6 sm:p-8"
        aria-label="Contact form"
      >
        <h2 className="font-display text-xl font-semibold text-meadow-700">
          Send a message
        </h2>
        <div className="mt-5 space-y-4">
          <div>
            <FieldLabel htmlFor="name" required>
              Your name
            </FieldLabel>
            <Input
              id="name"
              autoComplete="name"
              placeholder="e.g. Tanvir Ahmed"
              aria-invalid={Boolean(errors.name)}
              {...register('name')}
            />
            <FieldError message={errors.name?.message} />
          </div>
          <div>
            <FieldLabel htmlFor="email" required>
              Your email
            </FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
            <FieldError message={errors.email?.message} />
          </div>
          <div>
            <FieldLabel htmlFor="subject" required>
              Subject
            </FieldLabel>
            <Input
              id="subject"
              placeholder="What is this about?"
              aria-invalid={Boolean(errors.subject)}
              {...register('subject')}
            />
            <FieldError message={errors.subject?.message} />
          </div>
          <div>
            <FieldLabel htmlFor="message" required>
              Message
            </FieldLabel>
            <Textarea
              id="message"
              placeholder="Tell us everything…"
              aria-invalid={Boolean(errors.message)}
              {...register('message')}
            />
            <FieldError message={errors.message?.message} />
          </div>
          <Button type="submit" size="lg" fullWidth loading={sending}>
            {sending ? 'Sending…' : 'Send message'}
          </Button>
        </div>
      </form>
    </div>
  )
}