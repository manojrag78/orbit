import type { ValidationAdapter, ValidationResult, FieldError } from './index.js'

type ValibotSchema = {
  _run(
    dataset: { typed: boolean; value: unknown },
    config: { abortEarly: boolean },
  ): {
    typed: boolean
    output?: unknown
    issues?: Array<{ path?: Array<{ key: string }>; message: string }>
  }
}

/**
 * Creates a validation adapter from a Valibot schema.
 *
 * @example
 * import * as v from 'valibot'
 * import { valibotAdapter } from '@orbit-ui/validation/valibot'
 *
 * const schema = v.object({ name: v.string([v.minLength(2)]) })
 * const adapter = valibotAdapter(schema)
 */
export function valibotAdapter(schema: ValibotSchema): ValidationAdapter {
  return {
    async validate(_schema: unknown, data: unknown): Promise<ValidationResult> {
      const result = schema._run({ typed: false, value: data }, { abortEarly: false })
      if (!result.issues || result.issues.length === 0) {
        return { success: true, data: result.output }
      }
      const errors: FieldError[] = result.issues.map((issue) => ({
        field: issue.path?.map((p) => p.key).join('.') ?? '_form',
        message: issue.message,
      }))
      return { success: false, errors }
    },

    async validateField(
      _schema: unknown,
      field: string,
      value: unknown,
    ): Promise<FieldError | null> {
      // Valibot field-level validation — wrap in object and extract
      const result = schema._run({ typed: false, value: { [field]: value } }, { abortEarly: true })
      if (!result.issues || result.issues.length === 0) return null
      const issue = result.issues.find((i) => i.path?.some((p) => p.key === field))
      if (!issue) return null
      return { field, message: issue.message }
    },
  }
}
