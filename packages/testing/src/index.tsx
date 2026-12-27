// Re-export everything from testing libraries for convenience
export * from '@testing-library/react'
export * from '@testing-library/user-event'
export { axe, toHaveNoViolations } from 'jest-axe'

// Custom render wrapper
import { render, type RenderOptions, type RenderResult } from '@testing-library/react'
import React from 'react'

import type { UserEvent } from '@testing-library/user-event'

type OrbitRenderOptions = RenderOptions & {
  theme?: 'light' | 'dark'
}

/**
 * Custom render function that wraps components with ORBIT providers.
 * Extend this to add ThemeProvider, ToastProvider, etc. as your app grows.
 */
export function renderWithProviders(
  ui: React.ReactElement,
  options: OrbitRenderOptions = {},
): RenderResult {
  const { theme = 'light', ...renderOptions } = options

  function Wrapper({ children }: { children: React.ReactNode }) {
    return <div data-theme={theme}>{children}</div>
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}

/**
 * Wait for element to be accessible (polls until it appears)
 */
export async function waitForA11y(container: Element) {
  const { axe } = await import('jest-axe')
  return axe(container)
}

/**
 * Keyboard navigation helper - tabs through elements
 */
export async function tabThrough(user: UserEvent, count: number) {
  for (let i = 0; i < count; i++) {
    await user.tab()
  }
}
