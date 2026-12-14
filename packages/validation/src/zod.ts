import type { ValidationAdapter, ValidationResult, FieldError } from './index.js'

type ZodSchema = {
  safeParseAsync(
    data: unknown,
  ): Promise<{
    success: boolean
    data?: unknown
    error?: { issues: Array<{ path: Array<string | number>; message: string }> }
  }>
  shape?: Record<string, ZodSchema>
  _def?: unknown
}

function zodErrorsToFieldErrors(error: {
  issues: Array<{ path: Array<string | number>; message: string }>
}): FieldError[] {
  return error.issues.map((issue) => ({
    field: issue.path.join('.') || '_form',
    message: issue.message,
  }))
}

/**
 * Creates a validation adapter from a Zod schema.
 *
 * @example
 * import { z } from 'zod'
 * import { zodAdapter } from '@orbit-ui/validation/zod'
 *
 * const schema = z.object({ name: z.string().min(2) })
 * const adapter = zodAdapter(schema)
 */
export function zodAdapter(schema: ZodSchema): ValidationAdapter {
  return {
    async validate(_schema: unknown, data: unknown): Promise<ValidationResult> {
      const result = await schema.safeParseAsync(data)
      if (result.success) {
        return { success: true, data: result.data }
      }
      return {
        success: false,
        errors: zodErrorsToFieldErrors(result.error!),
      }
    },

    async validateField(
      _schema: unknown,
      field: string,
      value: unknown,
    ): Promise<FieldError | null> {
      if (!schema.shape?.[field]) return null
      const fieldSchema = schema.shape[field]
      const result = await fieldSchema.safeParseAsync(value)
      if (result.success) return null
      const issue = result.error!.issues[0]
      if (!issue) return null
      return { field, message: issue.message }
    },
  }
}
