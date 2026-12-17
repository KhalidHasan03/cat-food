export type Category = {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  created_at: string
}

export type Product = {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  compare_at_price: number | null
  category_id: string | null
  images: string[]
  stock: number
  is_active: boolean
  tags: string[]
  created_at: string
  category?: Category | null
}

export type CartItem = {
  product_id: string
  name: string
  slug: string
  price: number
  image: string | null
  quantity: number
  stock: number
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'

export const ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'confirmed',
  'shipped',
  'delivered',
  'cancelled',
]

export type OrderItem = {
  id: string
  order_id: string
  product_id: string
  product_name: string
  unit_price: number
  quantity: number
  line_total: number
}

export type Order = {
  id: string
  order_number: string
  customer_name: string
  phone: string
  email: string | null
  address: string
  city: string
  notes: string | null
  subtotal: number
  delivery_fee: number
  total: number
  status: OrderStatus
  payment_method: 'cod'
  created_at: string
  items?: OrderItem[]
}

export type ProductInput = Omit<Product, 'id' | 'created_at' | 'category'>

export type CategoryInput = Omit<Category, 'id' | 'created_at'>