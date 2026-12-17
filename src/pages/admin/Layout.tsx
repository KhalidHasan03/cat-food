import { useState } from 'react'
import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  ClipboardList,
  Loader2,
  Lock,
  LogOut,
  LayoutDashboard,
  Package,
} from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Field'
import { useAdminAuth } from '@/hooks/useAdmin'
import { cn } from '@/lib/utils'
import { useSEO } from '@/lib/seo'

export function AdminLoginPage() {
  useSEO({ title: 'Admin login' })
  const { signIn, isConfigured, loading, session } = useAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  if (!loading && isConfigured && session) {
    return <Navigate to="/admin" replace />
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await signIn(email, password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-meadow-700 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center">
          <Logo inverted />
        </div>
        {!isConfigured ? (
          <div className="rounded-3xl bg-white p-6 text-center text-sm text-ink-soft">
            <p className="font-semibold text-ink">Supabase isn't connected yet.</p>
            <p className="mt-2">
              Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>{' '}
              to your environment, run the SQL migration, then create your admin account
              to sign in here.
            </p>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="rounded-3xl bg-white p-6 shadow-2xl"
            aria-label="Admin sign in"
          >
            <h1 className="flex items-center gap-2 font-display text-xl font-semibold text-meadow-700">
              <Lock className="h-5 w-5" /> Owner sign in
            </h1>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-semibold">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <p role="alert" className="text-sm font-medium text-[#b4463a]">
                  {error}
                </p>
              )}
              <Button type="submit" fullWidth size="lg" loading={submitting || loading}>
                {submitting ? 'Signing in…' : 'Sign in'}
              </Button>
            </div>
          </form>
        )}
        <p className="mt-6 text-center">
          <Link to="/" className="text-sm font-medium text-meadow-200 hover:text-cream">
            ← Back to the store
          </Link>
        </p>
      </div>
    </div>
  )
}

const navItems = [
  { to: '', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: 'orders', label: 'Orders', icon: ClipboardList },
  { to: 'products', label: 'Products', icon: Package },
]

export function AdminLayout() {
  const { session, loading, signOut, isConfigured } = useAdminAuth()
  useSEO({ title: 'Admin' })

  if (!isConfigured) return <Navigate to="/admin/login" replace />
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-meadow-600" aria-label="Loading" />
      </div>
    )
  }
  if (!session) return <Navigate to="/admin/login" replace />

  return (
    <div className="flex min-h-screen bg-sand/50">
      <aside className="sticky top-0 hidden h-screen w-64 flex-col border-r border-sand bg-white p-5 md:flex">
        <Link to="/" className="mb-8">
          <Logo />
        </Link>
        <nav className="flex flex-col gap-1" aria-label="Admin">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={`/admin/${item.to}`}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors',
                  isActive
                    ? 'bg-meadow-600 text-cream'
                    : 'text-ink-soft hover:bg-meadow-50',
                )
              }
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto space-y-3">
          <div className="rounded-2xl bg-meadow-50 p-3 text-xs text-ink-soft">
            <span className="block font-semibold text-meadow-700">
              {session.user.email}
            </span>
            Signed in as owner
          </div>
          <Button variant="outline" fullWidth onClick={() => signOut()}>
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-sand bg-white/90 px-4 py-3 backdrop-blur md:hidden">
          <Logo className="[&>span>span:first-child]:hidden" />
          <Button variant="outline" size="sm" onClick={() => signOut()}>
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </header>
        <main className="flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}