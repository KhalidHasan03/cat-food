import { create } from 'zustand'

type UIState = {
  cartOpen: boolean
  searchOpen: boolean
  mobileNavOpen: boolean
  toast: { id: number; message: string; tone: 'success' | 'error' } | null
  setCartOpen: (open: boolean) => void
  setSearchOpen: (open: boolean) => void
  setMobileNavOpen: (open: boolean) => void
  showToast: (message: string, tone?: 'success' | 'error') => void
  dismissToast: () => void
}

export const useUIStore = create<UIState>((set) => ({
  cartOpen: false,
  searchOpen: false,
  mobileNavOpen: false,
  toast: null,
  setCartOpen: (cartOpen) => set({ cartOpen, mobileNavOpen: false }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen, cartOpen: false }),
  showToast: (message, tone = 'success') =>
    set({ toast: { id: Date.now(), message, tone } }),
  dismissToast: () => set({ toast: null }),
}))