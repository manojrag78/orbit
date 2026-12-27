import { describe, it, expect } from 'vitest'

import { nativeAdapter } from '../index.js'

describe('nativeAdapter', () => {
  describe('validate', () => {
    it('returns success for valid data', async () => {
      const result = await nativeAdapter.validate(
        {
          name: { rules: [{ type: 'required' }, { type: 'minLength', value: 2 }] },
          email: { rules: [{ type: 'required' }, { type: 'email' }] },
        },
        { name: 'John', email: 'john@example.com' },
      )
      expect(result.success).toBe(true)
    })

    it('returns errors for invalid data', async () => {
      const result = await nativeAdapter.validate(
        {
          name: { rules: [{ type: 'required', message: 'Name is required' }] },
        },
        { name: '' },
      )
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.errors[0]?.field).toBe('name')
        expect(result.errors[0]?.message).toBe('Name is required')
      }
    })

    it('validates email format', async () => {
      const result = await nativeAdapter.validate(
        { email: { rules: [{ type: 'email' }] } },
        { email: 'not-valid' },
      )
      expect(result.success).toBe(false)
    })

    it('validates minLength', async () => {
      const result = await nativeAdapter.validate(
        { pwd: { rules: [{ type: 'minLength', value: 8 }] } },
        { pwd: 'abc' },
      )
      expect(result.success).toBe(false)
    })

    it('passes when field is empty and not required', async () => {
      const result = await nativeAdapter.validate(
        { optional: { rules: [{ type: 'minLength', value: 5 }] } },
        { optional: '' },
      )
      expect(result.success).toBe(true)
    })
  })

  describe('validateField', () => {
    it('returns null for valid field', async () => {
      const result = await nativeAdapter.validateField(
        { name: { rules: [{ type: 'required' }] } },
        'name',
        'John',
      )
      expect(result).toBeNull()
    })

    it('returns error for invalid field', async () => {
      const result = await nativeAdapter.validateField(
        { name: { rules: [{ type: 'required' }] } },
        'name',
        '',
      )
      expect(result?.field).toBe('name')
      expect(result?.message).toBeDefined()
    })
  })
})
