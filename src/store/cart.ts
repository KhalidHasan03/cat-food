import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { CartItem, Product } from '@/types'

type CartState = {
  items: CartItem[]
  add: (product: Product, quantity?: number) => void
  remove: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clear: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (product, quantity = 1) => {
        const items = [...get().items]
        const existing = items.find((i) => i.product_id === product.id)
        if (existing) {
          existing.quantity = Math.min(existing.stock, existing.quantity + quantity)
        } else if (product.stock > 0) {
          items.push({
            product_id: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image: product.images[0] ?? null,
            quantity: Math.min(product.stock, quantity),
            stock: product.stock,
          })
        }
        set({ items })
      },
      remove: (productId) =>
        set({ items: get().items.filter((i) => i.product_id !== productId) }),
      updateQuantity: (productId, quantity) =>
        set({
          items: get()
            .items.map((i) =>
              i.product_id === productId
                ? { ...i, quantity: Math.max(0, Math.min(i.stock, quantity)) }
                : i,
            )
            .filter((i) => i.quantity > 0),
        }),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'meadow-paw-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
    },
  ),
)

export function useCartSubtotal() {
  const items = useCartStore((s) => s.items)
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0)
}

export function useCartCount() {
  const items = useCartStore((s) => s.items)
  return items.reduce((sum, i) => sum + i.quantity, 0)
}