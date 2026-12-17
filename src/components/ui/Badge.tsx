import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Badge({
  children,
  tone = 'leaf',
  className,
}: {
  children: ReactNode
  tone?: 'leaf' | 'paw' | 'ink' | 'cream' | 'danger'
  className?: string
}) {
  const tones = {
    leaf: 'bg-leaf-100 text-meadow-800',
    paw: 'bg-paw-200/70 text-[#8a4a26]',
    ink: 'bg-meadow-700 text-cream',
    cream: 'bg-cream text-meadow-700',
    danger: 'bg-[#fbe4e0] text-[#98382e]',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}