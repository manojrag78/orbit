// Core validation types

export type ValidationResult =
  { success: true; data: unknown } | { success: false; errors: FieldError[] }

export type FieldError = {
  field: string
  message: string
}

export type ValidationAdapter = {
  validate(schema: unknown, data: unknown): Promise<ValidationResult>
  validateField(schema: unknown, field: string, value: unknown): Promise<FieldError | null>
}

/**
 * Native built-in validation rules (no external library required)
 */
export type NativeRule =
  | { type: 'required'; message?: string }
  | { type: 'minLength'; value: number; message?: string }
  | { type: 'maxLength'; value: number; message?: string }
  | { type: 'min'; value: number; message?: string }
  | { type: 'max'; value: number; message?: string }
  | { type: 'pattern'; value: RegExp | string; message?: string }
  | { type: 'email'; message?: string }
  | { type: 'url'; message?: string }
  | {
      type: 'custom'
      fn: (value: unknown) => string | null | undefined | Promise<string | null | undefined>
      message?: string
    }

export type NativeFieldSchema = {
  rules?: NativeRule[]
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_REGEX = /^https?:\/\/.+/

async function runRule(rule: NativeRule, value: unknown): Promise<string | null> {
  const isEmpty = value === null || value === undefined || value === ''
  if (isEmpty && rule.type !== 'required' && rule.type !== 'custom') {
    return null
  }

  switch (rule.type) {
    case 'required':
      if (value === null || value === undefined || value === '') {
        return rule.message ?? 'This field is required'
      }
      break
    case 'minLength':
      if (typeof value === 'string' && value.length < rule.value) {
        return rule.message ?? `Must be at least ${rule.value} characters`
      }
      break
    case 'maxLength':
      if (typeof value === 'string' && value.length > rule.value) {
        return rule.message ?? `Must be at most ${rule.value} characters`
      }
      break
    case 'min':
      if (typeof value === 'number' && value < rule.value) {
        return rule.message ?? `Must be at least ${rule.value}`
      }
      break
    case 'max':
      if (typeof value === 'number' && value > rule.value) {
        return rule.message ?? `Must be at most ${rule.value}`
      }
      break
    case 'pattern': {
      const regex = typeof rule.value === 'string' ? new RegExp(rule.value) : rule.value
      if (typeof value === 'string' && !regex.test(value)) {
        return rule.message ?? 'Invalid format'
      }
      break
    }
    case 'email':
      if (typeof value === 'string' && value && !EMAIL_REGEX.test(value)) {
        return rule.message ?? 'Invalid email address'
      }
      break
    case 'url':
      if (typeof value === 'string' && value && !URL_REGEX.test(value)) {
        return rule.message ?? 'Invalid URL'
      }
      break
    case 'custom': {
      const result = await rule.fn(value)
      if (result) return result
      break
    }
  }
  return null
}

/**
 * Native validation adapter — no external library required
 */
export const nativeAdapter: ValidationAdapter = {
  async validate(schema: unknown, data: unknown): Promise<ValidationResult> {
    const fieldSchemas = schema as Record<string, NativeFieldSchema>
    const dataObj = data as Record<string, unknown>
    const errors: FieldError[] = []

    for (const [field, fieldSchema] of Object.entries(fieldSchemas)) {
      for (const rule of fieldSchema.rules ?? []) {
        const error = await runRule(rule, dataObj[field])
        if (error) {
          errors.push({ field, message: error })
          break // first error per field
        }
      }
    }

    if (errors.length > 0) {
      return { success: false, errors }
    }
    return { success: true, data }
  },

  async validateField(schema: unknown, field: string, value: unknown): Promise<FieldError | null> {
    const fieldSchemas = schema as Record<string, NativeFieldSchema>
    const fieldSchema = fieldSchemas[field]
    if (!fieldSchema) return null

    for (const rule of fieldSchema.rules ?? []) {
      const error = await runRule(rule, value)
      if (error) return { field, message: error }
    }
    return null
  },
}

export { nativeAdapter as createNativeAdapter }
