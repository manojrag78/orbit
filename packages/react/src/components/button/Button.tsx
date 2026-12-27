import { cn } from '@orbit-ui/core'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium',
    'ring-offset-background transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-9 rounded-md px-3',
        default: 'h-10 px-4 py-2',
        md: 'h-10 px-4 py-2',
        lg: 'h-11 rounded-md px-8',
        xl: 'h-12 rounded-md px-10 text-base',
        icon: 'h-10 w-10',
      },
      iconOnly: {
        true: 'gap-0',
        false: '',
      },
    },
    compoundVariants: [
      { iconOnly: true, size: 'sm', class: 'w-9 px-0' },
      { iconOnly: true, size: ['default', 'md'], class: 'w-10 px-0' },
      { iconOnly: true, size: 'lg', class: 'w-11 px-0' },
      { iconOnly: true, size: 'xl', class: 'w-12 px-0 text-base' },
      { iconOnly: true, size: 'icon', class: 'w-10 px-0' },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      iconOnly: false,
    },
  },
)

/** Scales slotted icons to match the button size. */
const iconVariants = cva('inline-flex shrink-0 items-center justify-center', {
  variants: {
    size: {
      sm: '[&_svg]:size-3.5',
      default: '[&_svg]:size-4',
      md: '[&_svg]:size-4',
      lg: '[&_svg]:size-4',
      xl: '[&_svg]:size-5',
      icon: '[&_svg]:size-4',
    },
  },
  defaultVariants: {
    size: 'default',
  },
})

type ButtonBaseProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label' | 'aria-labelledby'
> &
  Omit<VariantProps<typeof buttonVariants>, 'iconOnly'> & {
    /**
     * Renders the child element as the button (e.g. for `<Link>` integration).
     * Props are forwarded to the child; native `disabled` is replaced with `aria-disabled`.
     */
    asChild?: boolean
    /**
     * Shows a spinner, sets `aria-busy`, and disables the button.
     */
    loading?: boolean
    /**
     * Icon displayed before the label. Hidden from assistive technology.
     */
    leftIcon?: React.ReactNode
    /**
     * Icon displayed after the label. Hidden from assistive technology.
     */
    rightIcon?: React.ReactNode
  }

/**
 * Icon-only buttons need an accessible name. Provide `aria-label`,
 * `aria-labelledby`, or a string `children` (rendered visually hidden).
 */
type IconOnlyA11yProps =
  | { iconOnly: true; 'aria-label': string; 'aria-labelledby'?: string; children?: React.ReactNode }
  | { iconOnly: true; 'aria-labelledby': string; 'aria-label'?: string; children?: React.ReactNode }
  | { iconOnly: true; children: string; 'aria-label'?: string; 'aria-labelledby'?: string }

type StandardButtonA11yProps = {
  iconOnly?: false
  'aria-label'?: string
  'aria-labelledby'?: string
}

export type ButtonProps = ButtonBaseProps & (StandardButtonA11yProps | IconOnlyA11yProps)

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      iconOnly = false,
      asChild = false,
      loading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const onClick = props.onClick
    const rest = props as Omit<typeof props, 'onClick'>
    const isDisabled = Boolean(disabled) || loading

    const handleClick: React.MouseEventHandler<HTMLElement> = (event) => {
      if (isDisabled) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      ;(onClick as React.MouseEventHandler<HTMLElement> | undefined)?.(event)
    }

    let label: React.ReactNode = children
    let asChildElement: React.ReactElement<{ children?: React.ReactNode }> | null = null

    if (asChild) {
      asChildElement = React.Children.only(children) as React.ReactElement<{
        children?: React.ReactNode
      }>
      label = asChildElement.props.children
    }

    const isTextLabel =
      (typeof label === 'string' || typeof label === 'number') && String(label).trim().length > 0
    const hiddenLabel = iconOnly && isTextLabel ? <span className="sr-only">{label}</span> : null

    const renderIcon = (icon: React.ReactNode, key: string) => {
      if (icon === null || icon === undefined || icon === false) return null
      return (
        <span key={key} aria-hidden="true" data-slot="icon" className={cn(iconVariants({ size }))}>
          {icon}
        </span>
      )
    }

    const renderContent = (): React.ReactNode => {
      if (loading) {
        return (
          <>
            <Spinner size={size === 'xl' ? 'md' : 'sm'} />
            {iconOnly ? hiddenLabel : label}
          </>
        )
      }

      if (iconOnly) {
        return (
          <>
            {renderIcon(leftIcon ?? rightIcon ?? (isTextLabel ? null : label), 'icon')}
            {hiddenLabel}
          </>
        )
      }

      return (
        <>
          {renderIcon(leftIcon, 'left')}
          {label}
          {renderIcon(rightIcon, 'right')}
        </>
      )
    }

    const Comp = asChild ? Slot : 'button'
    const content = renderContent()

    return (
      <Comp
        ref={ref}
        {...rest}
        className={cn(buttonVariants({ variant, size, iconOnly: Boolean(iconOnly), className }))}
        {...(!asChild ? { disabled: isDisabled } : {})}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        data-disabled={isDisabled || undefined}
        data-loading={loading || undefined}
        onClick={handleClick}
      >
        {asChildElement ? React.cloneElement(asChildElement, undefined, content) : content}
      </Comp>
    )
  },
)
Button.displayName = 'Button'

export interface SpinnerProps extends Omit<React.SVGProps<SVGSVGElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg'
}

/** Inline spinner for the button loading state. */
function Spinner({ size = 'md', className, ...props }: SpinnerProps) {
  const sizeClass = size === 'sm' ? 'h-3 w-3' : size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'
  return (
    <svg
      {...props}
      className={cn('animate-spin', sizeClass, className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

export { Button, buttonVariants, Spinner }
