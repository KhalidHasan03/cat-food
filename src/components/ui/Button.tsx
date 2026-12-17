import { cloneElement, forwardRef } from 'react'
import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
type Size = 'sm' | 'md' | 'lg' | 'icon'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  loading?: boolean
  fullWidth?: boolean
  asChild?: boolean
  children?: ReactNode
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-meadow-600 text-cream hover:bg-meadow-700 shadow-sm shadow-meadow-600/20 active:bg-meadow-800',
  secondary:
    'bg-leaf-500 text-meadow-900 hover:bg-leaf-400 active:bg-leaf-600',
  outline:
    'border-2 border-meadow-200 bg-transparent text-meadow-700 hover:border-meadow-500 hover:bg-meadow-50',
  ghost: 'bg-transparent text-meadow-700 hover:bg-meadow-100',
  danger: 'bg-[#b4463a] text-white hover:bg-[#98382e]',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-13 px-7 text-base gap-2.5',
  icon: 'h-10 w-10 justify-center',
}

function buttonClasses(args: {
  variant: Variant
  size: Size
  fullWidth: boolean
  className?: string
}) {
  return cn(
    'inline-flex items-center justify-center rounded-full font-semibold transition-colors duration-150',
    'cursor-pointer disabled:cursor-not-allowed disabled:opacity-60',
    variantClasses[args.variant],
    sizeClasses[args.size],
    args.fullWidth && 'w-full',
    args.className,
  )
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      asChild = false,
      className,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const classes = buttonClasses({ variant, size, fullWidth, className })

    if (asChild) {
      const childElement = children as ReactElement
      const childProps = (childElement.props ?? {}) as Record<string, unknown>
      const merged: Record<string, unknown> = {
        ...props,
        className: cn(classes, childProps.className as string | undefined),
      }
      return cloneElement(childElement, merged)
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={classes}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
      </button>
    )
  },
)
Button.displayName = 'Button'