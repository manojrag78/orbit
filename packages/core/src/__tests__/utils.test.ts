import { describe, it, expect, vi } from 'vitest'

import {
  formatBytes,
  debounce,
  throttle,
  uniqueId,
  isPlainObject,
  deepMerge,
  clamp,
  capitalize,
  toKebabCase,
  toCamelCase,
  omit,
  pick,
} from '../utils.js'

describe('core utils', () => {
  it('formatBytes formats sizes correctly', () => {
    expect(formatBytes(0)).toBe('0 B')
    expect(formatBytes(1024)).toBe('1 KB')
    expect(formatBytes(1024 * 1024 * 1.5, 1)).toBe('1.5 MB')
  })

  it('debounce delays execution', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100)
    debounced('a')
    debounced('b')
    expect(fn).not.toHaveBeenCalled()
    vi.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledOnce()
    expect(fn).toHaveBeenCalledWith('b')
    vi.useRealTimers()
  })

  it('throttle limits execution rate', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const throttled = throttle(fn, 100)
    throttled(1)
    throttled(2)
    expect(fn).toHaveBeenCalledOnce()
    expect(fn).toHaveBeenCalledWith(1)
    vi.advanceTimersByTime(100)
    throttled(3)
    expect(fn).toHaveBeenCalledTimes(2)
    vi.useRealTimers()
  })

  it('uniqueId generates unique prefixed IDs', () => {
    const a = uniqueId('btn')
    const b = uniqueId('btn')
    expect(a.startsWith('btn-')).toBe(true)
    expect(a).not.toBe(b)
  })

  it('isPlainObject checks plain objects', () => {
    expect(isPlainObject({})).toBe(true)
    expect(isPlainObject({ a: 1 })).toBe(true)
    expect(isPlainObject([])).toBe(false)
    expect(isPlainObject(null)).toBe(false)
    expect(isPlainObject('str')).toBe(false)
  })

  it('deepMerge merges nested objects', () => {
    const result = deepMerge(
      { a: 1, nested: { x: 1, y: 2 } } as Record<string, unknown>,
      { nested: { y: 3, z: 4 } } as Record<string, unknown>,
    )
    expect(result).toEqual({ a: 1, nested: { x: 1, y: 3, z: 4 } })
  })

  it('clamp restricts numbers to bounds', () => {
    expect(clamp(5, 0, 10)).toBe(5)
    expect(clamp(-5, 0, 10)).toBe(0)
    expect(clamp(15, 0, 10)).toBe(10)
  })

  it('string case helpers work', () => {
    expect(capitalize('orbit')).toBe('Orbit')
    expect(toKebabCase('helloWorld')).toBe('hello-world')
    expect(toCamelCase('hello-world')).toBe('helloWorld')
  })

  it('pick and omit select/exclude keys', () => {
    const obj = { a: 1, b: 2, c: 3 }
    expect(pick(obj, ['a', 'c'])).toEqual({ a: 1, c: 3 })
    expect(omit(obj, ['b'])).toEqual({ a: 1, c: 3 })
  })
})
