import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { HomePage } from '@/pages/Home'
import { Spinner } from '@/components/ui/Spinner'

const ShopPage = lazy(() =>
  import('@/pages/Shop').then((m) => ({ default: m.ShopPage })),
)
const ProductDetailPage = lazy(() =>
  import('@/pages/ProductDetail').then((m) => ({ default: m.ProductDetailPage })),
)
const CartPage = lazy(() =>
  import('@/pages/Cart').then((m) => ({ default: m.CartPage })),
)
const CheckoutPage = lazy(() =>
  import('@/pages/Checkout').then((m) => ({ default: m.CheckoutPage })),
)
const OrderConfirmationPage = lazy(() =>
  import('@/pages/Checkout').then((m) => ({ default: m.OrderConfirmationPage })),
)
const AboutPage = lazy(() =>
  import('@/pages/About').then((m) => ({ default: m.AboutPage })),
)
const ContactPage = lazy(() =>
  import('@/pages/Contact').then((m) => ({ default: m.ContactPage })),
)
const FAQPage = lazy(() =>
  import('@/pages/FAQ').then((m) => ({ default: m.FAQPage })),
)
const ShippingReturnsPage = lazy(() =>
  import('@/pages/Policies').then((m) => ({ default: m.ShippingReturnsPage })),
)
const PrivacyPage = lazy(() =>
  import('@/pages/Policies').then((m) => ({ default: m.PrivacyPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFound').then((m) => ({ default: m.NotFoundPage })),
)

const AdminLoginPage = lazy(() =>
  import('@/pages/admin/Layout').then((m) => ({ default: m.AdminLoginPage })),
)
const AdminLayout = lazy(() =>
  import('@/pages/admin/Layout').then((m) => ({ default: m.AdminLayout })),
)
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/Dashboard').then((m) => ({ default: m.AdminDashboardPage })),
)
const AdminOrdersPage = lazy(() =>
  import('@/pages/admin/Orders').then((m) => ({ default: m.AdminOrdersPage })),
)
const AdminOrderDetailPage = lazy(() =>
  import('@/pages/admin/OrderDetail').then((m) => ({ default: m.AdminOrderDetailPage })),
)
const AdminProductsPage = lazy(() =>
  import('@/pages/admin/Products').then((m) => ({ default: m.AdminProductsPage })),
)
const AdminProductFormPage = lazy(() =>
  import('@/pages/admin/ProductForm').then((m) => ({ default: m.AdminProductFormPage })),
)

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<Spinner label="Loading…" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="orders/:id" element={<AdminOrderDetailPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="products/new" element={<AdminProductFormPage />} />
            <Route path="products/:id" element={<AdminProductFormPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}