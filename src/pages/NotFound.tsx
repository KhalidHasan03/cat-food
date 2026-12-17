import { Link } from 'react-router-dom'
import { PawPrint } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useSEO } from '@/lib/seo'

export function NotFoundPage() {
  useSEO({ title: 'Page not found', path: '/404' })

  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <PawPrint className="h-14 w-14 text-meadow-300" aria-hidden="true" />
      <p className="mt-6 font-display text-6xl font-bold text-meadow-700">404</p>
      <h1 className="mt-2 font-display text-2xl font-semibold text-ink">
        This page wandered off
      </h1>
      <p className="mt-2 max-w-sm text-ink-soft">
        Even the best-behaved links sometimes chase a laser pointer. Let's get you home.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  )
}