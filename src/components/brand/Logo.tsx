import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn('h-9 w-9', className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="15" fill="var(--color-meadow-600)" />
      <path
        d="M0 42 C8 34 14 38 22 34 C30 30 36 33 44 28 C52 24 58 28 64 22 V0 H0 Z"
        fill="var(--color-cream)"
        opacity="0.9"
      />
      <g fill="var(--color-cream)">
        <ellipse cx="18.5" cy="22" rx="3.6" ry="4.8" />
        <ellipse cx="28" cy="17.5" rx="3.6" ry="4.8" />
        <ellipse cx="37.5" cy="20" rx="3.6" ry="4.8" />
        <ellipse cx="21" cy="41" rx="3.6" ry="4.8" />
        <ellipse cx="41" cy="40" rx="3.6" ry="4.8" />
      </g>
      <path
        d="M29 60 C29 47 38 38 50 32 C45 40 38 47 29 60 Z"
        fill="var(--color-leaf-400)"
      />
      <line
        x1="33"
        y1="59"
        x2="47"
        y2="35"
        stroke="var(--color-meadow-700)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Logo({
  className,
  inverted,
}: {
  className?: string
  inverted?: boolean
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="h-9 w-9 rounded-xl" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-xl font-semibold tracking-tight',
            inverted ? 'text-cream' : 'text-meadow-700',
          )}
        >
          Meadow <span className="text-paw-400">&amp;</span> Paw
        </span>
        <span
          className={cn(
            'mt-1 text-[10px] font-semibold uppercase tracking-[0.22em]',
            inverted ? 'text-sand' : 'text-meadow-400',
          )}
        >
          Premium Cat Food
        </span>
      </span>
    </span>
  )
}