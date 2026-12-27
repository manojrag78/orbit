import { describe, it, expect } from 'vitest'

import {
  buildInitialValues,
  validateAllFields,
  validateField,
  getVisibleFields,
  evaluateConditional,
} from '../engine.js'

import type { FormField } from '../types.js'

const textField: FormField = {
  name: 'name',
  type: 'text',
  label: 'Name',
  validation: { required: true, minLength: 2 },
}

const emailField: FormField = {
  name: 'email',
  type: 'email',
  label: 'Email',
  validation: { required: true, email: true },
}

describe('buildInitialValues', () => {
  it('returns empty strings for text fields', () => {
    const values = buildInitialValues([textField, emailField])
    expect(values).toEqual({ name: '', email: '' })
  })

  it('returns false for checkbox fields', () => {
    const field: FormField = { name: 'agreed', type: 'checkbox' }
    expect(buildInitialValues([field])).toEqual({ agreed: false })
  })

  it('returns empty arrays for multi-select', () => {
    const field: FormField = { name: 'tags', type: 'multi-select', options: [] }
    expect(buildInitialValues([field])).toEqual({ tags: [] })
  })

  it('uses defaultValue from schema', () => {
    const field: FormField = { name: 'role', type: 'text', defaultValue: 'admin' }
    expect(buildInitialValues([field])).toEqual({ role: 'admin' })
  })
})

describe('validateField', () => {
  it('returns null for valid required text', async () => {
    const error = await validateField(textField, 'John', {})
    expect(error).toBeNull()
  })

  it('returns error for empty required field', async () => {
    const error = await validateField(textField, '', {})
    expect(error).toBe('This field is required')
  })

  it('returns custom required message', async () => {
    const field: FormField = {
      name: 'x',
      type: 'text',
      validation: { required: 'Please fill this in' },
    }
    const error = await validateField(field, '', {})
    expect(error).toBe('Please fill this in')
  })

  it('validates minLength', async () => {
    const error = await validateField(textField, 'J', {})
    expect(error).toMatch(/at least 2/)
  })

  it('validates email format', async () => {
    const error = await validateField(emailField, 'not-an-email', {})
    expect(error).toMatch(/invalid email/i)
  })

  it('validates valid email passes', async () => {
    const error = await validateField(emailField, 'test@example.com', {})
    expect(error).toBeNull()
  })

  it('validates custom rule', async () => {
    const field: FormField = {
      name: 'code',
      type: 'text',
      validation: {
        custom: (val) => (val === 'secret' ? null : 'Wrong code'),
      },
    }
    expect(await validateField(field, 'wrong', {})).toBe('Wrong code')
    expect(await validateField(field, 'secret', {})).toBeNull()
  })
})

describe('validateAllFields', () => {
  it('returns errors for all invalid fields', async () => {
    const errors = await validateAllFields([textField, emailField], { name: '', email: '' })
    expect(errors.name).toBeDefined()
    expect(errors.email).toBeDefined()
  })

  it('returns empty object when all valid', async () => {
    const errors = await validateAllFields([textField, emailField], {
      name: 'John',
      email: 'john@example.com',
    })
    expect(errors).toEqual({})
  })
})

describe('getVisibleFields', () => {
  const selectField: FormField = {
    name: 'type',
    type: 'select',
    options: [],
  }
  const conditionalField: FormField = {
    name: 'details',
    type: 'text',
    conditional: {
      conditions: [{ field: 'type', operator: 'eq', value: 'advanced' }],
    },
  }

  it('shows field when condition matches', () => {
    const visible = getVisibleFields([selectField, conditionalField], { type: 'advanced' })
    expect(visible.map((f) => f.name)).toContain('details')
  })

  it('hides field when condition does not match', () => {
    const visible = getVisibleFields([selectField, conditionalField], { type: 'basic' })
    expect(visible.map((f) => f.name)).not.toContain('details')
  })

  it('shows fields with no conditional always', () => {
    const visible = getVisibleFields([textField], { name: '' })
    expect(visible).toHaveLength(1)
  })
})

describe('evaluateConditional', () => {
  it('evaluates eq operator correctly', () => {
    expect(
      evaluateConditional({ conditions: [{ field: 'x', operator: 'eq', value: 'a' }] }, { x: 'a' }),
    ).toBe(true)

    expect(
      evaluateConditional({ conditions: [{ field: 'x', operator: 'eq', value: 'a' }] }, { x: 'b' }),
    ).toBe(false)
  })

  it('evaluates neq operator', () => {
    expect(
      evaluateConditional(
        { conditions: [{ field: 'x', operator: 'neq', value: 'a' }] },
        { x: 'b' },
      ),
    ).toBe(true)
  })

  it('evaluates empty / not_empty operators', () => {
    expect(
      evaluateConditional({ conditions: [{ field: 'x', operator: 'empty' }] }, { x: '' }),
    ).toBe(true)
    expect(
      evaluateConditional({ conditions: [{ field: 'x', operator: 'not_empty' }] }, { x: 'value' }),
    ).toBe(true)
  })

  it('evaluates AND mode (default)', () => {
    expect(
      evaluateConditional(
        {
          mode: 'and',
          conditions: [
            { field: 'a', operator: 'eq', value: '1' },
            { field: 'b', operator: 'eq', value: '2' },
          ],
        },
        { a: '1', b: '2' },
      ),
    ).toBe(true)

    expect(
      evaluateConditional(
        {
          mode: 'and',
          conditions: [
            { field: 'a', operator: 'eq', value: '1' },
            { field: 'b', operator: 'eq', value: '2' },
          ],
        },
        { a: '1', b: 'x' },
      ),
    ).toBe(false)
  })

  it('evaluates OR mode', () => {
    expect(
      evaluateConditional(
        {
          mode: 'or',
          conditions: [
            { field: 'a', operator: 'eq', value: '1' },
            { field: 'b', operator: 'eq', value: '2' },
          ],
        },
        { a: 'x', b: '2' },
      ),
    ).toBe(true)
  })

  it('evaluates hide action', () => {
    expect(
      evaluateConditional(
        {
          action: 'hide',
          conditions: [{ field: 'x', operator: 'eq', value: 'a' }],
        },
        { x: 'a' },
      ),
    ).toBe(false) // condition matches but action is 'hide' → not visible
  })
})
