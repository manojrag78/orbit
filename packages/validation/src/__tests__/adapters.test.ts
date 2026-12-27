import * as v from 'valibot'
import { describe, it, expect } from 'vitest'
import * as yup from 'yup'
import { z } from 'zod'

import { valibotAdapter } from '../valibot.js'
import { yupAdapter } from '../yup.js'
import { zodAdapter } from '../zod.js'

describe('zodAdapter', () => {
  const schema = z.object({
    name: z.string().min(2, 'Too short'),
    email: z.string().email('Invalid email'),
  })
  const adapter = zodAdapter(schema)

  it('validates valid data', async () => {
    const res = await adapter.validate(null, { name: 'Alice', email: 'alice@example.com' })
    expect(res.success).toBe(true)
  })

  it('returns field errors for invalid data', async () => {
    const res = await adapter.validate(null, { name: 'A', email: 'bad' })
    expect(res.success).toBe(false)
    if (!res.success) {
      expect(res.errors).toEqual([
        { field: 'name', message: 'Too short' },
        { field: 'email', message: 'Invalid email' },
      ])
    }
  })

  it('validates a single field', async () => {
    expect(await adapter.validateField(null, 'name', 'A')).toEqual({
      field: 'name',
      message: 'Too short',
    })
    expect(await adapter.validateField(null, 'name', 'Alice')).toBeNull()
  })
})

describe('yupAdapter', () => {
  const schema = yup.object({
    name: yup.string().min(2, 'Too short').required('Required'),
    email: yup.string().email('Invalid email').required('Required'),
  })
  const adapter = yupAdapter(schema)

  it('validates valid data', async () => {
    const res = await adapter.validate(null, { name: 'Bob', email: 'bob@example.com' })
    expect(res.success).toBe(true)
  })

  it('returns field errors for invalid data', async () => {
    const res = await adapter.validate(null, { name: 'B', email: 'bad' })
    expect(res.success).toBe(false)
    if (!res.success) {
      expect(res.errors.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('validates a single field', async () => {
    const err = await adapter.validateField(null, 'name', 'B')
    expect(err?.field).toBe('name')
    expect(await adapter.validateField(null, 'name', 'Bob')).toBeNull()
  })
})

describe('valibotAdapter', () => {
  const schema = v.object({
    name: v.pipe(v.string(), v.minLength(2, 'Too short')),
    email: v.pipe(v.string(), v.email('Invalid email')),
  })
  const adapter = valibotAdapter(schema as never)

  it('validates valid data', async () => {
    const res = await adapter.validate(null, { name: 'Carol', email: 'carol@example.com' })
    expect(res.success).toBe(true)
  })

  it('returns field errors for invalid data', async () => {
    const res = await adapter.validate(null, { name: 'C', email: 'bad' })
    expect(res.success).toBe(false)
    if (!res.success) {
      expect(res.errors.length).toBeGreaterThanOrEqual(2)
    }
  })
})
