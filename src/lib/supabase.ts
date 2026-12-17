import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseConfigured = Boolean(url && anonKey)

export const supabase = url && anonKey ? createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null

export function storageUrl(path: string | null | undefined) {
  if (!path) return null
  if (/^https?:\/\//.test(path)) return path
  return `${import.meta.env.VITE_SUPABASE_URL as string}/storage/v1/object/public/product-images/${path}`
}