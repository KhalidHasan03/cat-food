import { useCallback, useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import type {
  Category,
  CategoryInput,
  Order,
  OrderItem,
  ProductInput,
} from '@/types'

export function useAdminAuth() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let active = true
    supabase.auth.getSession().then(({ data }) => {
      if (active) {
        setSession(data.session)
        setLoading(false)
      }
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      if (active) setSession(s)
    })
    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) throw new Error('Supabase is not configured yet')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }, [])

  const signOut = useCallback(async () => {
    await supabase?.auth.signOut()
  }, [])

  return { session, loading, signIn, signOut, isConfigured: Boolean(supabase) }
}

export function useAdminOrders() {
  return useQuery({
    queryKey: ['admin-orders'],
    queryFn: async (): Promise<Order[]> => {
      if (!supabase) return []
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(200)
      if (error) throw error
      return (data ?? []) as Order[]
    },
  })
}

export function useAdminOrder(id: string | undefined) {
  return useQuery({
    queryKey: ['admin-order', id],
    queryFn: async (): Promise<Order | null> => {
      if (!supabase || !id) return null
      const [orderRes, itemsRes] = await Promise.all([
        supabase.from('orders').select('*').eq('id', id).maybeSingle(),
        supabase.from('order_items').select('*').eq('order_id', id),
      ])
      if (orderRes.error) throw orderRes.error
      if (itemsRes.error) throw itemsRes.error
      const items = (itemsRes.data ?? []) as OrderItem[]
      return { ...(orderRes.data as Order), items }
    },
    enabled: Boolean(id && supabase),
  })
}

export async function updateOrderStatus(id: string, status: string) {
  if (!supabase) throw new Error('Supabase is not configured')
  const { error } = await supabase.from('orders').update({ status }).eq('id', id)
  if (error) throw error
}

export async function upsertProduct(input: ProductInput & { id?: string }) {
  if (!supabase) throw new Error('Supabase is not configured')
  const payload = {
    name: input.name,
    slug: input.slug,
    description: input.description,
    price: input.price,
    compare_at_price: input.compare_at_price,
    category_id: input.category_id,
    images: input.images,
    stock: input.stock,
    is_active: input.is_active,
    tags: input.tags,
  }
  if (input.id) {
    const { error } = await supabase.from('products').update(payload).eq('id', input.id)
    if (error) throw error
  } else {
    const { error } = await supabase.from('products').insert(payload)
    if (error) throw error
  }
}

export async function deleteProduct(id: string) {
  if (!supabase) throw new Error('Supabase is not configured')
  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) throw error
}

export async function upsertCategory(
  input: CategoryInput & { id?: string },
  client = supabase,
): Promise<Category> {
  if (!client) throw new Error('Supabase is not configured')
  const payload = {
    name: input.name,
    slug: input.slug,
    description: input.description,
    image_url: input.image_url,
  }
  if (input.id) {
    const { data, error } = await client
      .from('categories')
      .update(payload)
      .eq('id', input.id)
      .select()
      .single()
    if (error) throw error
    return data as Category
  }
  const { data, error } = await client
    .from('categories')
    .insert(payload)
    .select()
    .single()
  if (error) throw error
  return data as Category
}

export async function uploadProductImage(file: File, folder = 'product-images') {
  if (!supabase) throw new Error('Supabase is not configured')
  const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '-')}`
  const { error } = await supabase.storage.from(folder).upload(fileName, file, {
    cacheControl: '3600',
    upsert: false,
  })
  if (error) throw error
  return fileName
}

export function useInvalidateCatalog() {
  const queryClient = useQueryClient()
  return useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['products'] })
    queryClient.invalidateQueries({ queryKey: ['categories'] })
    queryClient.invalidateQueries({ queryKey: ['admin-orders'] })
  }, [queryClient])
}