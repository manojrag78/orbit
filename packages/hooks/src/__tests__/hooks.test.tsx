import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

import {
  useDisclosure,
  usePrevious,
  useDebounce,
  useLocalStorage,
  useMount,
  useUnmount,
  useClipboard,
} from '../index.js'

describe('useDisclosure', () => {
  it('defaults to closed', () => {
    const { result } = renderHook(() => useDisclosure())
    expect(result.current.isOpen).toBe(false)
  })

  it('respects defaultOpen=true', () => {
    const { result } = renderHook(() => useDisclosure(true))
    expect(result.current.isOpen).toBe(true)
  })

  it('opens, closes, and toggles', () => {
    const { result } = renderHook(() => useDisclosure())
    act(() => result.current.open())
    expect(result.current.isOpen).toBe(true)
    act(() => result.current.close())
    expect(result.current.isOpen).toBe(false)
    act(() => result.current.toggle())
    expect(result.current.isOpen).toBe(true)
    act(() => result.current.toggle())
    expect(result.current.isOpen).toBe(false)
  })
})

describe('usePrevious', () => {
  it('returns undefined on initial render and previous value after update', () => {
    const { result, rerender } = renderHook(({ val }) => usePrevious(val), {
      initialProps: { val: 1 },
    })
    expect(result.current).toBeUndefined()
    rerender({ val: 2 })
    expect(result.current).toBe(1)
    rerender({ val: 5 })
    expect(result.current).toBe(2)
  })
})

describe('useDebounce', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('debounces value updates', () => {
    const { result, rerender } = renderHook(({ val }) => useDebounce(val, 300), {
      initialProps: { val: 'a' },
    })
    expect(result.current).toBe('a')
    rerender({ val: 'ab' })
    expect(result.current).toBe('a')
    act(() => vi.advanceTimersByTime(300))
    expect(result.current).toBe('ab')
  })
})

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('stores and retrieves values', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))
    expect(result.current[0]).toBe('initial')
    act(() => result.current[1]('updated'))
    expect(result.current[0]).toBe('updated')
    expect(JSON.parse(window.localStorage.getItem('test-key')!)).toBe('updated')
  })

  it('supports functional updates', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0))
    act(() => result.current[1]((prev) => prev + 1))
    expect(result.current[0]).toBe(1)
  })
})

describe('useMount & useUnmount', () => {
  it('calls mount on mount and unmount on unmount', () => {
    const onMount = vi.fn()
    const onUnmount = vi.fn()
    const { unmount } = renderHook(() => {
      useMount(onMount)
      useUnmount(onUnmount)
    })
    expect(onMount).toHaveBeenCalledOnce()
    expect(onUnmount).not.toHaveBeenCalled()
    unmount()
    expect(onUnmount).toHaveBeenCalledOnce()
  })
})

describe('useClipboard', () => {
  it('copies text to clipboard and resets copied state', async () => {
    vi.useFakeTimers()
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    })

    const { result } = renderHook(() => useClipboard(1000))
    expect(result.current.copied).toBe(false)

    await act(async () => {
      await result.current.copy('hello orbit')
    })
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('hello orbit')
    expect(result.current.copied).toBe(true)

    act(() => vi.advanceTimersByTime(1000))
    expect(result.current.copied).toBe(false)
    vi.useRealTimers()
  })
})
