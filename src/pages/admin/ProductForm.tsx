import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ImagePlus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { FieldLabel, Input, Select, Textarea } from '@/components/ui/Field'
import { Skeleton } from '@/components/ui/Skeleton'
import { upsertProduct, uploadProductImage, useInvalidateCatalog } from '@/hooks/useAdmin'
import { useCategories, useProducts } from '@/hooks/useCatalog'
import { useUIStore } from '@/store/ui'
import { slugify } from '@/lib/utils'
import { storageUrl } from '@/lib/supabase'

export function AdminProductFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditing = Boolean(id)
  const { data: products, isLoading } = useProducts(true)
  const { data: categories } = useCategories()
  const invalidate = useInvalidateCatalog()
  const showToast = useUIStore((s) => s.showToast)
  const navigate = useNavigate()

  const existing = products?.find((p) => p.id === id)

  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    price: '',
    compare_at_price: '',
    category_id: '',
    stock: '',
    tags: '',
    is_active: true,
    images: [] as string[],
  })
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (existing) {
      // Sync the form once the product loads (edit mode).
      // oxlint-disable-next-line react/set-state-in-effect
      setForm({
        name: existing.name,
        slug: existing.slug,
        description: existing.description ?? '',
        price: String(existing.price),
        compare_at_price: existing.compare_at_price ? String(existing.compare_at_price) : '',
        category_id: existing.category_id ?? '',
        stock: String(existing.stock),
        tags: existing.tags.join(', '),
        is_active: existing.is_active,
        images: existing.images,
      })
    }
  }, [existing])

  const setName = (name: string) =>
    setForm((f) => ({ ...f, name, slug: isEditing ? f.slug : slugify(name) }))

  const upload = async (file: File) => {
    setUploading(true)
    try {
      const path = await uploadProductImage(file)
      setForm((f) => ({ ...f, images: [...f.images, path] }))
      showToast('Image uploaded')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Upload failed', 'error')
    } finally {
      setUploading(false)
    }
  }

  const removeImage = (path: string) =>
    setForm((f) => ({ ...f, images: f.images.filter((i) => i !== path) }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const price = Number(form.price)
    const stock = Number(form.stock)
    if (!form.name.trim() || !Number.isFinite(price) || price <= 0) {
      setError('Please add a name and a valid price.')
      return
    }
    if (!Number.isFinite(stock) || stock < 0) {
      setError('Stock must be a valid number.')
      return
    }
    setSaving(true)
    try {
      await upsertProduct({
        ...(isEditing && id ? { id } : {}),
        name: form.name.trim(),
        slug: slugify(form.slug || form.name) || 'product',
        description: form.description.trim() || null,
        price,
        compare_at_price: form.compare_at_price ? Number(form.compare_at_price) : null,
        category_id: form.category_id || null,
        stock,
        is_active: form.is_active,
        tags: form.tags
          .split(',')
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean),
        images: form.images,
      })
      showToast(isEditing ? 'Product updated' : 'Product created')
      await invalidate()
      navigate('/admin/products')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save product')
    } finally {
      setSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-2xl space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <Link
          to="/admin/products"
          className="inline-flex items-center gap-1 text-sm font-semibold text-meadow-600 hover:text-meadow-800"
        >
          <ArrowLeft className="h-4 w-4" /> Products
        </Link>
        <h1 className="mt-1 font-display text-3xl font-semibold text-meadow-700">
          {isEditing ? 'Edit product' : 'New product'}
        </h1>
      </div>

      <form
        onSubmit={submit}
        className="space-y-6 rounded-3xl border border-sand bg-white p-6"
        noValidate
      >
        {error && (
          <p role="alert" className="rounded-2xl bg-[#fbe4e0] p-3 text-sm font-medium text-[#98382e]">
            {error}
          </p>
        )}

        <div className="space-y-4">
          <div>
            <FieldLabel htmlFor="p-name" required>
              Product name
            </FieldLabel>
            <Input
              id="p-name"
              value={form.name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Chicken Feast Dry Food 1.5kg"
              required
            />
          </div>
          <div>
            <FieldLabel htmlFor="p-slug">URL slug (auto from name)</FieldLabel>
            <Input
              id="p-slug"
              value={form.slug}
              onChange={(e) => setForm((f) => ({ ...f, slug: slugify(e.target.value) }))}
            />
          </div>
          <div>
            <FieldLabel htmlFor="p-desc">Description</FieldLabel>
            <Textarea
              id="p-desc"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="p-price" required>
                Price (BDT)
              </FieldLabel>
              <Input
                id="p-price"
                type="number"
                min="0"
                step="1"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                placeholder="1200"
                required
              />
            </div>
            <div>
              <FieldLabel htmlFor="p-compare">Compare-at price (optional)</FieldLabel>
              <Input
                id="p-compare"
                type="number"
                min="0"
                step="1"
                value={form.compare_at_price}
                onChange={(e) =>
                  setForm((f) => ({ ...f, compare_at_price: e.target.value }))
                }
                placeholder="1500"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="p-cat">Category</FieldLabel>
              <Select
                id="p-cat"
                value={form.category_id}
                onChange={(e) => setForm((f) => ({ ...f, category_id: e.target.value }))}
              >
                <option value="">None</option>
                {(categories ?? []).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <FieldLabel htmlFor="p-stock" required>
                Stock quantity
              </FieldLabel>
              <Input
                id="p-stock"
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                placeholder="20"
                required
              />
            </div>
          </div>

          <div>
            <FieldLabel htmlFor="p-tags">Tags (comma separated)</FieldLabel>
            <Input
              id="p-tags"
              value={form.tags}
              onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
              placeholder="best-seller, chicken, high-protein"
            />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 block text-sm font-semibold text-ink">Images</legend>
          <div className="flex flex-wrap gap-3">
            {form.images.map((path) => (
              <div key={path} className="relative">
                <img
                  src={storageUrl(path) ?? ''}
                  alt=""
                  className="h-24 w-24 rounded-2xl border border-sand object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(path)}
                  aria-label="Remove image"
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#b4463a] text-white"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
            <label
              className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-meadow-200 text-meadow-400 transition-colors hover:border-meadow-400 hover:text-meadow-600"
            >
              {uploading ? (
                <span className="text-xs font-semibold">Uploading…</span>
              ) : (
                <>
                  <ImagePlus className="h-6 w-6" aria-hidden="true" />
                  <span className="sr-only">Upload image</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                disabled={uploading}
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) void upload(file)
                  e.target.value = ''
                }}
              />
            </label>
          </div>
        </fieldset>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-ink">
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))}
            className="h-4 w-4 accent-meadow-600"
          />
          Visible in the shop
        </label>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button type="submit" size="lg" loading={saving}>
            {saving ? 'Saving…' : isEditing ? 'Save changes' : 'Create product'}
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/admin/products">Cancel</Link>
          </Button>
        </div>
      </form>
    </div>
  )
}
