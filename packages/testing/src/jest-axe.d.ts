declare module 'jest-axe' {
  import type { RunOptions, AxeResults } from 'axe-core'

  export const axe: (html: Element | string, options?: RunOptions) => Promise<AxeResults>
  export const toHaveNoViolations: {
    toHaveNoViolations: (received: AxeResults) => { pass: boolean; message: () => string }
  }
  export function configureAxe(options?: RunOptions): typeof axe
}
