import { Outlet } from 'react-router-dom'
import { AnnouncementBar, Navbar, SearchOverlay } from '@/components/layout/Navbar'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { Footer } from '@/components/layout/Footer'
import { Toast } from '@/components/ui/Toast'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <Toast />
    </div>
  )
}