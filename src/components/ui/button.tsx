import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-[var(--font-label)] text-xs font-semibold uppercase tracking-[0.08em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--coral)] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        solid: 'bg-[var(--ink)] text-[var(--paper)] hover:-translate-y-0.5 hover:bg-[#353535]',
        outline:
          'border border-current/30 bg-transparent text-current hover:-translate-y-0.5 hover:border-current hover:bg-black/5',
        coral: 'bg-[var(--coral)] text-white hover:-translate-y-0.5 hover:bg-[#e20f0f]',
        ghost: 'text-current hover:bg-black/5',
      },
      size: {
        sm: 'min-h-10 px-4',
        md: 'min-h-12 px-6',
        lg: 'min-h-14 px-7',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'solid',
      size: 'md',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

// oxlint-disable-next-line react/only-export-components
export { Button, buttonVariants }
