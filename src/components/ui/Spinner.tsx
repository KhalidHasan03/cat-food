import { Loader2 } from 'lucide-react'

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <Loader2 className="h-8 w-8 animate-spin text-meadow-500" aria-hidden="true" />
      <p className="text-sm font-medium text-ink-soft">{label}</p>
    </div>
  )
}