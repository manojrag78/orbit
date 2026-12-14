import type { ValidationAdapter, ValidationResult, FieldError } from './index.js'

type YupSchema = {
  validate(data: unknown, options?: { abortEarly?: boolean }): Promise<unknown>
  validateAt(path: string, data: unknown): Promise<unknown>
}

type YupValidationError = {
  inner: Array<{ path: string; message: string }>
  path?: string
  message: string
}

/**
 * Creates a validation adapter from a Yup schema.
 *
 * @example
 * import * as yup from 'yup'
 * import { yupAdapter } from '@orbit-ui/validation/yup'
 *
 * const schema = yup.object({ name: yup.string().min(2) })
 * const adapter = yupAdapter(schema)
 */
export function yupAdapter(schema: YupSchema): ValidationAdapter {
  return {
    async validate(_schema: unknown, data: unknown): Promise<ValidationResult> {
      try {
        const result = await schema.validate(data, { abortEarly: false })
        return { success: true, data: result }
      } catch (err) {
        const yupErr = err as YupValidationError
        const errors: FieldError[] = yupErr.inner.length
          ? yupErr.inner.map((e) => ({ field: e.path, message: e.message }))
          : [{ field: yupErr.path ?? '_form', message: yupErr.message }]
        return { success: false, errors }
      }
    },

    async validateField(
      _schema: unknown,
      field: string,
      value: unknown,
    ): Promise<FieldError | null> {
      try {
        await schema.validateAt(field, { [field]: value })
        return null
      } catch (err) {
        const yupErr = err as YupValidationError
        return { field, message: yupErr.message }
      }
    },
  }
}
