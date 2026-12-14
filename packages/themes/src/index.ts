// Theme provider types and utilities

export type Theme = 'light' | 'dark' | 'system'

export interface ThemeConfig {
  defaultTheme?: Theme
  storageKey?: string
  attribute?: 'class' | 'data-theme'
}

/**
 * Gets the current resolved theme (not 'system')
 */
export function getResolvedTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

/**
 * Applies a theme to the document root
 */
export function applyTheme(
  theme: Theme,
  config: ThemeConfig = {},
): void {
  if (typeof document === 'undefined') return

  const { attribute = 'data-theme' } = config
  const root = document.documentElement
  const resolved = theme === 'system' ? getResolvedTheme() : theme

  if (attribute === 'class') {
    root.classList.remove('light', 'dark')
    root.classList.add(resolved)
  } else {
    root.setAttribute('data-theme', resolved)
  }
}

/**
 * Persist theme preference
 */
export function persistTheme(theme: Theme, storageKey = 'orbit-theme'): void {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(storageKey, theme)
  } catch {
    // ignore
  }
}

/**
 * Load persisted theme preference
 */
export function loadPersistedTheme(storageKey = 'orbit-theme'): Theme | null {
  if (typeof localStorage === 'undefined') return null
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored
    }
  } catch {
    // ignore
  }
  return null
}
