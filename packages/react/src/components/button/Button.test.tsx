import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import * as React from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Button } from './Button.js'

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
  })

  it('renders all variants without errors', () => {
    const variants = ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'] as const
    for (const variant of variants) {
      const { unmount } = render(<Button variant={variant}>Button</Button>)
      expect(screen.getByRole('button')).toBeInTheDocument()
      unmount()
    }
  })

  it('renders all sizes without errors', () => {
    const sizes = ['sm', 'default', 'md', 'lg', 'xl', 'icon'] as const
    for (const size of sizes) {
      const { unmount } = render(<Button size={size}>B</Button>)
      expect(screen.getByRole('button')).toBeInTheDocument()
      unmount()
    }
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click</Button>)
    await user.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(
      <Button disabled onClick={handleClick}>
        Click
      </Button>,
    )
    await user.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('shows a loading spinner and disables the button even when disabled is false', () => {
    render(
      <Button loading disabled={false}>
        Submit
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-disabled', 'true')
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button).toHaveAttribute('data-loading', 'true')
    expect(button.querySelector('svg')).toHaveClass('animate-spin')
  })

  it('does not call onClick while loading', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(
      <Button loading onClick={handleClick}>
        Submit
      </Button>,
    )
    await user.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('renders leftIcon and rightIcon as decorative, size-aware slots', () => {
    render(
      <Button
        size="xl"
        leftIcon={<span data-testid="left-icon" />}
        rightIcon={<span data-testid="right-icon" />}
      >
        Go
      </Button>,
    )
    const leftSlot = screen.getByTestId('left-icon').parentElement
    const rightSlot = screen.getByTestId('right-icon').parentElement

    expect(leftSlot).toHaveAttribute('aria-hidden', 'true')
    expect(rightSlot).toHaveAttribute('aria-hidden', 'true')
    expect(leftSlot).toHaveClass('[&_svg]:size-5')
  })

  it('renders an accessible icon-only button', () => {
    render(<Button iconOnly aria-label="Add item" leftIcon={<span data-testid="plus-icon" />} />)
    const button = screen.getByRole('button', { name: 'Add item' })

    expect(button).toHaveClass('w-10')
    expect(button).not.toHaveTextContent('Add item')
    expect(screen.getByTestId('plus-icon')).toBeInTheDocument()
  })

  it('uses string children as a visually hidden label for icon-only buttons', () => {
    render(
      <Button iconOnly size="sm" leftIcon={<span data-testid="delete-icon" />}>
        Delete
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Delete' })

    expect(button).toHaveClass('w-9')
    expect(screen.getByText('Delete')).toHaveClass('sr-only')
  })

  it('does not render a text label as a visible icon in icon-only mode', () => {
    const { container } = render(<Button iconOnly>Add</Button>)
    const button = screen.getByRole('button', { name: 'Add' })

    expect(screen.getByText('Add')).toHaveClass('sr-only')
    expect(container.querySelector('[data-slot="icon"]')).not.toBeInTheDocument()
    expect(button).toHaveTextContent('Add')
  })

  it('keeps the accessible name when an icon-only button is loading', () => {
    render(
      <Button
        iconOnly
        loading
        aria-label="Refresh"
        leftIcon={<span data-testid="refresh-icon" />}
      />,
    )
    const button = screen.getByRole('button', { name: 'Refresh' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByTestId('refresh-icon')).not.toBeInTheDocument()
  })

  it('supports asChild with icons', () => {
    render(
      <Button asChild leftIcon={<span data-testid="docs-icon" />}>
        <a href="/docs">Docs</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Docs' })

    expect(link).toHaveAttribute('href', '/docs')
    expect(link).toHaveClass('inline-flex')
    expect(link).not.toHaveAttribute('disabled')
    expect(screen.getByTestId('docs-icon')).toBeInTheDocument()
  })

  it('prevents clicks for disabled asChild buttons', () => {
    const handleClick = vi.fn()
    render(
      <Button asChild loading onClick={handleClick}>
        <a href="/docs">Docs</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Docs' })

    fireEvent.click(link)
    expect(handleClick).not.toHaveBeenCalled()
    expect(link).toHaveAttribute('aria-disabled', 'true')
  })

  it('is accessible', async () => {
    const { container } = render(<Button>Accessible Button</Button>)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('is accessible as an icon-only button', async () => {
    const { container } = render(
      <Button iconOnly aria-label="Add item" leftIcon={<span data-testid="plus" />} />,
    )
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('is keyboard focusable', async () => {
    const user = userEvent.setup()
    render(<Button>Focus me</Button>)
    await user.tab()
    expect(screen.getByRole('button')).toHaveFocus()
  })

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLButtonElement>()
    render(<Button ref={ref}>Ref test</Button>)
    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })
})
