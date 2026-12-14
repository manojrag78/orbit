import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges Tailwind CSS class names with conflict resolution.
 * Uses clsx for conditional classes and tailwind-merge for deduplication.
 *
 * @example
 * cn('px-4 py-2', 'px-8') // => 'py-2 px-8'
 * cn('text-red-500', condition && 'text-blue-500') // conditional
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
