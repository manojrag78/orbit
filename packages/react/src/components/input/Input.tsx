import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@orbit-ui/core'

const inputVariants = cva(
  [
    'flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background',
    'file:border-0 file:bg-transparent file:text-sm file:font-medium',
    'placeholder:text-muted-foreground',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'transition-colors',
  ],
  {
    variants: {
      size: {
        sm: 'h-8 px-2 text-xs',
        default: 'h-10',
        lg: 'h-12 px-4 text-base',
      },
      state: {
        default: '',
        error: 'border-destructive focus-visible:ring-destructive',
        success: 'border-success focus-visible:ring-success',
      },
    },
    defaultVariants: {
      size: 'default',
      state: 'default',
    },
  },
)

export interface InputProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  /**
   * Error state — adds red border and ring
   */
  error?: boolean
  /**
   * Icon displayed on the left inside the input
   */
  leftElement?: React.ReactNode
  /**
   * Icon/element displayed on the right inside the input
   */
  rightElement?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, size, state, error, leftElement, rightElement, ...props }, ref) => {
    const resolvedState = error ? 'error' : state

    if (leftElement || rightElement) {
      return (
        <div className="relative flex items-center">
          {leftElement && (
            <div className="pointer-events-none absolute left-3 flex items-center text-muted-foreground">
              {leftElement}
            </div>
          )}
          <input
            type={type}
            ref={ref}
            className={cn(
              inputVariants({ size, state: resolvedState }),
              leftElement && 'pl-10',
              rightElement && 'pr-10',
              className,
            )}
            aria-invalid={error ?? undefined}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 flex items-center text-muted-foreground">
              {rightElement}
            </div>
          )}
        </div>
      )
    }

    return (
      <input
        type={type}
        ref={ref}
        className={cn(inputVariants({ size, state: resolvedState }), className)}
        aria-invalid={error ?? undefined}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'

export { Input, inputVariants }
