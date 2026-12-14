import * as React from 'react'
import * as SwitchPrimitive from '@radix-ui/react-switch'

import { cn } from '@orbit-ui/core'

export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  size?: 'sm' | 'default' | 'lg'
}

const Switch = React.forwardRef<React.ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  ({ className, size = 'default', ...props }, ref) => {
    const rootSize = {
      sm: 'h-4 w-8',
      default: 'h-6 w-11',
      lg: 'h-7 w-14',
    }[size]

    const thumbSize = {
      sm: 'h-3 w-3 data-[state=checked]:translate-x-4',
      default: 'h-5 w-5 data-[state=checked]:translate-x-5',
      lg: 'h-6 w-6 data-[state=checked]:translate-x-7',
    }[size]

    return (
      <SwitchPrimitive.Root
        ref={ref}
        className={cn(
          'peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'data-[state=checked]:bg-primary data-[state=unchecked]:bg-input',
          rootSize,
          className,
        )}
        {...props}
      >
        <SwitchPrimitive.Thumb
          className={cn(
            'pointer-events-none block rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=unchecked]:translate-x-0',
            thumbSize,
          )}
        />
      </SwitchPrimitive.Root>
    )
  },
)
Switch.displayName = SwitchPrimitive.Root.displayName

export { Switch }
