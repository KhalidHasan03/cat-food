import { useQuery } from '@tanstack/react-query'
import { FAKE_CATEGORIES, FAKE_PRODUCTS } from '@/data/catalog'
import { isSupabaseConfigured, storageUrl, supabase } from '@/lib/supabase'
import type { Category, Product } from '@/types'

function mapProduct(raw: Record<string, unknown>): Product {
  const images = Array.isArray(raw.images) ? raw.images.filter(Boolean) : []
  const category = raw.category as Record<string, unknown> | null
  return {
    id: raw.id as string,
    name: raw.name as string,
    slug: raw.slug as string,
    description: (raw.description as string) ?? null,
    price: Number(raw.price),
    compare_at_price: raw.compare_at_price != null ? Number(raw.compare_at_price) : null,
    category_id: (raw.category_id as string) ?? null,
    images: images
      .map((img) => storageUrl(img as string))
      .filter((u): u is string => Boolean(u)),
    stock: Number(raw.stock),
    is_active: raw.is_active !== false,
    tags: Array.isArray(raw.tags) ? (raw.tags as string[]) : [],
    created_at: (raw.created_at as string) ?? new Date().toISOString(),
    category: category
      ? ({
          id: (category.id as string) ?? '',
          name: (category.name as string) ?? '',
          slug: (category.slug as string) ?? '',
          description: null,
          image_url: null,
          created_at: '',
        } satisfies Category)
      : null,
  }
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async (): Promise<Category[]> => {
      if (!isSupabaseConfigured || !supabase) return FAKE_CATEGORIES
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')
      if (error) throw error
      return (data ?? []) as Category[]
    },
    staleTime: 5 * 60 * 1000,
  })
}

export function useProducts(includeInactive = false) {
  return useQuery({
    queryKey: ['products', { includeInactive }],
    queryFn: async (): Promise<Product[]> => {
      if (!isSupabaseConfigured || !supabase) {
        return includeInactive ? FAKE_PRODUCTS : FAKE_PRODUCTS.filter((product) => product.is_active)
      }
      const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(name, slug)')
        .order('created_at', { ascending: false })
      if (error) throw error
      const mapped = (data ?? []).map((row) => mapProduct(row))
      return includeInactive ? mapped : mapped.filter((product) => product.is_active)
    },
    staleTime: 2 * 60 * 1000,
  })
}

export function useProduct(slug: string | undefined) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: async (): Promise<Product | null> => {
      if (!slug) return null
      if (!isSupabaseConfigured || !supabase) {
        return FAKE_PRODUCTS.find((p) => p.slug === slug) ?? null
      }
      const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(name, slug)')
        .eq('slug', slug)
        .maybeSingle()
      if (error) throw error
      return data ? mapProduct(data) : null
    },
    enabled: Boolean(slug),
    staleTime: 2 * 60 * 1000,
  })
}
