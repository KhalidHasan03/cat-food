export const SITE = {
  name: 'Meadow & Paw',
  tagline: 'Premium cat food, treats & essentials',
  description:
    'Meadow & Paw delivers premium cat food, treats and essentials across Bangladesh. Cash on delivery, loved by cats and trusted by owners.',
  currency: 'BDT',
  email: 'hello@meadowandpaw.com',
  supportPhone: '+8801XXXXXXXXX',
  supportWhatsApp: '+8801XXXXXXXXX',
  cities: [
    'Dhaka',
    'Chattogram',
    'Khulna',
    'Rajshahi',
    'Sylhet',
    'Barishal',
    'Rangpur',
    'Mymensingh',
    'Other',
  ] as const,
  social: {
    facebook: '#',
    instagram: '#',
  },
}

const parseEnvNumber = (key: string, fallback: number) => {
  const raw = import.meta.env[key]
  const value = typeof raw === 'string' ? Number(raw) : NaN
  return Number.isFinite(value) && value > 0 ? value : fallback
}

export const SHOP = {
  deliveryFee: parseEnvNumber('VITE_DELIVERY_FEE', 60),
  freeDeliveryThreshold: parseEnvNumber('VITE_FREE_DELIVERY_THRESHOLD', 1500),
  phonePrefix: import.meta.env.VITE_PHONE_PREFIX ?? '+880',
}

export function isFreeDelivery(subtotal: number) {
  return subtotal >= SHOP.freeDeliveryThreshold
}

export function deliveryFeeFor(subtotal: number) {
  return isFreeDelivery(subtotal) ? 0 : SHOP.deliveryFee
}