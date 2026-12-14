import type { Condition, ConditionalLogic, FormField, FormSchema } from './types.js'

/**
 * Evaluate a single condition against current form values
 */
function evaluateCondition(condition: Condition, values: Record<string, unknown>): boolean {
  const fieldValue = values[condition.field]
  const { operator, value } = condition

  switch (operator) {
    case 'eq':
      return fieldValue === value
    case 'neq':
      return fieldValue !== value
    case 'gt':
      return typeof fieldValue === 'number' && typeof value === 'number' && fieldValue > value
    case 'lt':
      return typeof fieldValue === 'number' && typeof value === 'number' && fieldValue < value
    case 'gte':
      return typeof fieldValue === 'number' && typeof value === 'number' && fieldValue >= value
    case 'lte':
      return typeof fieldValue === 'number' && typeof value === 'number' && fieldValue <= value
    case 'includes':
      return Array.isArray(fieldValue) && fieldValue.includes(value)
    case 'not_includes':
      return !Array.isArray(fieldValue) || !fieldValue.includes(value)
    case 'empty':
      return (
        fieldValue === null ||
        fieldValue === undefined ||
        fieldValue === '' ||
        (Array.isArray(fieldValue) && fieldValue.length === 0)
      )
    case 'not_empty':
      return (
        fieldValue !== null &&
        fieldValue !== undefined &&
        fieldValue !== '' &&
        (!Array.isArray(fieldValue) || fieldValue.length > 0)
      )
    default:
      return true
  }
}

/**
 * Evaluate conditional logic and return whether the field should be SHOWN
 */
export function evaluateConditional(
  conditional: ConditionalLogic,
  values: Record<string, unknown>,
): boolean {
  const { mode = 'and', conditions, action = 'show' } = conditional

  const matches =
    mode === 'and'
      ? conditions.every((c) => evaluateCondition(c, values))
      : conditions.some((c) => evaluateCondition(c, values))

  // For 'show': show when condition matches; hide when it doesn't
  // For 'hide': hide when condition matches; show when it doesn't
  const isVisible = action === 'show' ? matches : !matches
  return isVisible
}

/**
 * Returns the visible fields based on current form values
 */
export function getVisibleFields(
  fields: FormField[],
  values: Record<string, unknown>,
): FormField[] {
  return fields.filter((field) => {
    if (!field.conditional) return true
    return evaluateConditional(field.conditional, values)
  })
}

/**
 * Extract all fields from a schema (flattened, including steps)
 */
export function getAllFields(schema: FormSchema): FormField[] {
  if (schema.fields) return schema.fields
  if (schema.steps) return schema.steps.flatMap((step) => step.fields)
  return []
}

/**
 * Build initial form values from schema defaults
 */
export function buildInitialValues(fields: FormField[]): Record<string, unknown> {
  const values: Record<string, unknown> = {}
  for (const field of fields) {
    if (field.type === 'hidden') {
      values[field.name] = field.defaultValue ?? ''
    } else if (field.type === 'checkbox') {
      values[field.name] = field.defaultValue ?? false
    } else if (field.type === 'switch') {
      values[field.name] = field.defaultValue ?? false
    } else if (field.type === 'checkbox-group' || field.type === 'multi-select') {
      values[field.name] = field.defaultValue ?? []
    } else if (field.type === 'number') {
      values[field.name] = field.defaultValue ?? ''
    } else {
      values[field.name] = field.defaultValue ?? ''
    }
  }
  return values
}

/**
 * Validate a single field value using field's validation rules
 */
export async function validateField(
  field: FormField,
  value: unknown,
  allValues: Record<string, unknown>,
): Promise<string | null> {
  const { validation } = field
  if (!validation) return null

  // Required
  if (validation.required) {
    const isEmpty =
      value === null ||
      value === undefined ||
      value === '' ||
      (Array.isArray(value) && value.length === 0)
    if (isEmpty) {
      return typeof validation.required === 'string'
        ? validation.required
        : 'This field is required'
    }
  }

  // Skip remaining rules if empty and not required
  if (value === '' || value === null || value === undefined) return null

  // MinLength
  if (validation.minLength !== undefined) {
    const { value: min, message } =
      typeof validation.minLength === 'number'
        ? { value: validation.minLength, message: undefined }
        : validation.minLength
    if (typeof value === 'string' && value.length < min) {
      return message ?? `Must be at least ${min} characters`
    }
  }

  // MaxLength
  if (validation.maxLength !== undefined) {
    const { value: max, message } =
      typeof validation.maxLength === 'number'
        ? { value: validation.maxLength, message: undefined }
        : validation.maxLength
    if (typeof value === 'string' && value.length > max) {
      return message ?? `Must be at most ${max} characters`
    }
  }

  // Min
  if (validation.min !== undefined) {
    const { value: min, message } =
      typeof validation.min === 'number'
        ? { value: validation.min, message: undefined }
        : validation.min
    if (typeof value === 'number' && value < min) {
      return message ?? `Must be at least ${min}`
    }
  }

  // Max
  if (validation.max !== undefined) {
    const { value: max, message } =
      typeof validation.max === 'number'
        ? { value: validation.max, message: undefined }
        : validation.max
    if (typeof value === 'number' && value > max) {
      return message ?? `Must be at most ${max}`
    }
  }

  // Email
  if (validation.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (typeof value === 'string' && !emailRegex.test(value)) {
      return typeof validation.email === 'string' ? validation.email : 'Invalid email address'
    }
  }

  // URL
  if (validation.url) {
    const urlRegex = /^https?:\/\/.+/
    if (typeof value === 'string' && !urlRegex.test(value)) {
      return typeof validation.url === 'string' ? validation.url : 'Invalid URL'
    }
  }

  // Pattern
  if (validation.pattern !== undefined) {
    const { value: pat, message } =
      typeof validation.pattern === 'string'
        ? { value: validation.pattern, message: undefined }
        : validation.pattern
    const regex = new RegExp(pat)
    if (typeof value === 'string' && !regex.test(value)) {
      return message ?? 'Invalid format'
    }
  }

  // Custom
  if (validation.custom) {
    const result = await validation.custom(value, allValues)
    if (result) return result
  }

  return null
}

/**
 * Validate all visible fields
 */
export async function validateAllFields(
  fields: FormField[],
  values: Record<string, unknown>,
): Promise<Record<string, string>> {
  const errors: Record<string, string> = {}
  const visibleFields = getVisibleFields(fields, values)

  await Promise.all(
    visibleFields.map(async (field) => {
      const error = await validateField(field, values[field.name], values)
      if (error) errors[field.name] = error
    }),
  )

  return errors
}
