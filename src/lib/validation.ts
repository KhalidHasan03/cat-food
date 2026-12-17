import { z } from 'zod'

const phoneRegex = /^(\+?88)?01[3-9]\d{8}$/

export const checkoutSchema = z.object({
  name: z.string().min(2, 'Please enter your full name').max(80),
  phone: z
    .string()
    .regex(phoneRegex, 'Enter a valid Bangladeshi mobile number, e.g. 01712345678'),
  email: z.union([z.literal(''), z.string().email('Enter a valid email address')]),
  address: z.string().min(8, 'Please enter a complete delivery address').max(300),
  city: z.string().min(1, 'Please select your city'),
  notes: z.string().max(500, 'Keep notes under 500 characters'),
})

export type CheckoutValues = z.infer<typeof checkoutSchema>

export const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name').max(80),
  email: z.string().email('Enter a valid email address'),
  subject: z.string().min(3, 'Please add a subject').max(120),
  message: z.string().min(10, 'Your message should be at least 10 characters').max(2000),
})

export type ContactValues = z.infer<typeof contactSchema>

export function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, '').replace(/^880/, '')
  return `+880${digits}`
}