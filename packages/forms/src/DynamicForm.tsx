import React, { useState, useCallback, useRef, type FormEvent } from 'react'

import {
  type FormSchema,
  type FormField,
  type FieldOption,
  buildInitialValues,
  getAllFields,
  getVisibleFields,
  validateAllFields,
  validateField,
} from '@orbit-ui/form-engine'
import { type ValidationAdapter } from '@orbit-ui/validation'

// ─── Types ───────────────────────────────────────────────────────────────────

export type FieldComponentProps = {
  field: FormField
  value: unknown
  error: string | undefined
  touched: boolean
  onChange: (value: unknown) => void
  onBlur: () => void
}

export type CustomFieldRegistry = Record<string, React.ComponentType<FieldComponentProps>>

export type DynamicFormProps = {
  /** Form schema defining fields and structure */
  schema: FormSchema
  /** Initial values (overrides schema defaultValue) */
  initialValues?: Record<string, unknown>
  /** Called when form is submitted with valid data */
  onSubmit: (data: Record<string, unknown>) => void | Promise<void>
  /** Called when field value changes */
  onChange?: (name: string, value: unknown, allValues: Record<string, unknown>) => void
  /** External validation adapter (Zod, Yup, Valibot) */
  validationAdapter?: ValidationAdapter
  /** Registry of custom field components */
  customFields?: CustomFieldRegistry
  /** CSS class for the form element */
  className?: string
  /** Disable the entire form */
  disabled?: boolean
  /** Show a loading state on the submit button */
  loading?: boolean
  /** Server-side validation errors keyed by field name */
  serverErrors?: Record<string, string>
  /** Callback fired when dirty state changes */
  onDirtyChange?: (isDirty: boolean) => void
}

// ─── Default Field Renderers ─────────────────────────────────────────────────

function DefaultTextField({ field, value, error, touched, onChange, onBlur }: FieldComponentProps) {
  return (
    <div className="orbit-field">
      {field.label && (
        <label htmlFor={field.name} className="orbit-label">
          {field.label}
          {field.validation?.required && (
            <span aria-hidden="true" className="orbit-required">
              {' '}
              *
            </span>
          )}
        </label>
      )}
      <input
        id={field.name}
        name={field.name}
        type={field.type === 'email' ? 'email' : field.type === 'password' ? 'password' : 'text'}
        value={typeof value === 'string' ? value : ''}
        placeholder={field.placeholder}
        disabled={field.disabled}
        readOnly={field.type !== 'custom' && 'readOnly' in field ? field.readOnly : undefined}
        aria-invalid={touched && !!error}
        aria-describedby={
          error ? `${field.name}-error` : field.description ? `${field.name}-desc` : undefined
        }
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className="orbit-input"
      />
      {field.description && (
        <p id={`${field.name}-desc`} className="orbit-description">
          {field.description}
        </p>
      )}
      {touched && error && (
        <p id={`${field.name}-error`} className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function DefaultTextareaField({
  field,
  value,
  error,
  touched,
  onChange,
  onBlur,
}: FieldComponentProps) {
  const f = field as Extract<FormField, { type: 'textarea' }>
  return (
    <div className="orbit-field">
      {field.label && (
        <label htmlFor={field.name} className="orbit-label">
          {field.label}
          {field.validation?.required && (
            <span aria-hidden="true" className="orbit-required">
              {' '}
              *
            </span>
          )}
        </label>
      )}
      <textarea
        id={field.name}
        name={field.name}
        value={typeof value === 'string' ? value : ''}
        placeholder={field.placeholder}
        disabled={field.disabled}
        rows={f.rows ?? 4}
        aria-invalid={touched && !!error}
        aria-describedby={
          error ? `${field.name}-error` : field.description ? `${field.name}-desc` : undefined
        }
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className="orbit-textarea"
      />
      {field.description && (
        <p id={`${field.name}-desc`} className="orbit-description">
          {field.description}
        </p>
      )}
      {touched && error && (
        <p id={`${field.name}-error`} className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function DefaultSelectField({
  field,
  value,
  error,
  touched,
  onChange,
  onBlur,
}: FieldComponentProps) {
  const f = field as Extract<FormField, { type: 'select' }>
  return (
    <div className="orbit-field">
      {field.label && (
        <label htmlFor={field.name} className="orbit-label">
          {field.label}
          {field.validation?.required && (
            <span aria-hidden="true" className="orbit-required">
              {' '}
              *
            </span>
          )}
        </label>
      )}
      <select
        id={field.name}
        name={field.name}
        value={typeof value === 'string' || typeof value === 'number' ? String(value) : ''}
        disabled={field.disabled}
        aria-invalid={touched && !!error}
        aria-describedby={error ? `${field.name}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className="orbit-select"
      >
        <option value="">{field.placeholder ?? 'Select an option'}</option>
        {f.options.map((opt: FieldOption) => (
          <option key={String(opt.value)} value={String(opt.value)} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
      {touched && error && (
        <p id={`${field.name}-error`} className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function DefaultCheckboxField({ field, value, error, touched, onChange }: FieldComponentProps) {
  const f = field as Extract<FormField, { type: 'checkbox' }>
  return (
    <div className="orbit-field orbit-field--checkbox">
      <label className="orbit-checkbox-label">
        <input
          type="checkbox"
          name={field.name}
          checked={typeof value === 'boolean' ? value : false}
          disabled={field.disabled}
          aria-invalid={touched && !!error}
          onChange={(e) => onChange(e.target.checked)}
          className="orbit-checkbox"
        />
        <span>{f.checkboxLabel ?? field.label}</span>
      </label>
      {touched && error && (
        <p className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function DefaultSwitchField({ field, value, error, touched, onChange }: FieldComponentProps) {
  const f = field as Extract<FormField, { type: 'switch' }>
  const checked = typeof value === 'boolean' ? value : false
  return (
    <div className="orbit-field orbit-field--switch">
      <label className="orbit-switch-label">
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={f.switchLabel ?? field.label}
          disabled={field.disabled}
          onClick={() => onChange(!checked)}
          className={`orbit-switch ${checked ? 'orbit-switch--checked' : ''}`}
        >
          <span className="orbit-switch-thumb" />
        </button>
        <span>{f.switchLabel ?? field.label}</span>
      </label>
      {touched && error && (
        <p className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function DefaultNumberField({
  field,
  value,
  error,
  touched,
  onChange,
  onBlur,
}: FieldComponentProps) {
  return (
    <div className="orbit-field">
      {field.label && (
        <label htmlFor={field.name} className="orbit-label">
          {field.label}
          {field.validation?.required && (
            <span aria-hidden="true" className="orbit-required">
              {' '}
              *
            </span>
          )}
        </label>
      )}
      <input
        id={field.name}
        name={field.name}
        type="number"
        value={typeof value === 'number' ? value : ''}
        placeholder={field.placeholder}
        disabled={field.disabled}
        aria-invalid={touched && !!error}
        aria-describedby={error ? `${field.name}-error` : undefined}
        onChange={(e) => onChange(e.target.valueAsNumber)}
        onBlur={onBlur}
        className="orbit-input"
      />
      {touched && error && (
        <p id={`${field.name}-error`} className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function DefaultRadioField({ field, value, error, touched, onChange }: FieldComponentProps) {
  const f = field as Extract<FormField, { type: 'radio' }>
  return (
    <fieldset className="orbit-field orbit-field--radio">
      {field.label && (
        <legend className="orbit-label">
          {field.label}
          {field.validation?.required && (
            <span aria-hidden="true" className="orbit-required">
              {' '}
              *
            </span>
          )}
        </legend>
      )}
      <div className="orbit-radio-group">
        {f.options.map((opt: FieldOption) => (
          <label key={String(opt.value)} className="orbit-radio-label">
            <input
              type="radio"
              name={field.name}
              value={String(opt.value)}
              checked={value === opt.value}
              disabled={field.disabled || opt.disabled}
              onChange={() => onChange(opt.value)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
      {touched && error && (
        <p className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  )
}

function DefaultCheckboxGroupField({
  field,
  value,
  error,
  touched,
  onChange,
}: FieldComponentProps) {
  const f = field as Extract<FormField, { type: 'checkbox-group' }>
  const selected = Array.isArray(value) ? value : []
  const toggleOption = (optVal: unknown) => {
    const next = selected.includes(optVal)
      ? selected.filter((v) => v !== optVal)
      : [...selected, optVal]
    onChange(next)
  }
  return (
    <fieldset className="orbit-field orbit-field--checkbox-group">
      {field.label && (
        <legend className="orbit-label">
          {field.label}
          {field.validation?.required && (
            <span aria-hidden="true" className="orbit-required">
              {' '}
              *
            </span>
          )}
        </legend>
      )}
      <div className="orbit-checkbox-group">
        {f.options.map((opt: FieldOption) => (
          <label key={String(opt.value)} className="orbit-checkbox-label">
            <input
              type="checkbox"
              name={`${field.name}[]`}
              checked={selected.includes(opt.value)}
              disabled={field.disabled || opt.disabled}
              onChange={() => toggleOption(opt.value)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
      {touched && error && (
        <p className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  )
}

function DefaultDateField({ field, value, error, touched, onChange, onBlur }: FieldComponentProps) {
  const f = field as Extract<FormField, { type: 'date' | 'time' }>
  return (
    <div className="orbit-field">
      {field.label && (
        <label htmlFor={field.name} className="orbit-label">
          {field.label}
          {field.validation?.required && (
            <span aria-hidden="true" className="orbit-required">
              {' '}
              *
            </span>
          )}
        </label>
      )}
      <input
        id={field.name}
        name={field.name}
        type={f.type}
        value={typeof value === 'string' ? value : ''}
        min={f.min}
        max={f.max}
        disabled={field.disabled}
        aria-invalid={touched && !!error}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className="orbit-input"
      />
      {touched && error && (
        <p id={`${field.name}-error`} className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function DefaultFileField({ field, error, touched, onChange }: FieldComponentProps) {
  const f = field as Extract<FormField, { type: 'file' }>
  return (
    <div className="orbit-field">
      {field.label && (
        <label htmlFor={field.name} className="orbit-label">
          {field.label}
          {field.validation?.required && (
            <span aria-hidden="true" className="orbit-required">
              {' '}
              *
            </span>
          )}
        </label>
      )}
      <input
        id={field.name}
        name={field.name}
        type="file"
        accept={f.accept}
        multiple={f.multiple}
        disabled={field.disabled}
        aria-invalid={touched && !!error}
        onChange={(e) => {
          const files = Array.from(e.target.files ?? [])
          onChange(f.multiple ? files : (files[0] ?? null))
        }}
        className="orbit-input"
      />
      {touched && error && (
        <p id={`${field.name}-error`} className="orbit-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

// ─── Field Renderer ───────────────────────────────────────────────────────────

function renderField(
  field: FormField,
  value: unknown,
  error: string | undefined,
  touched: boolean,
  onChange: (value: unknown) => void,
  onBlur: () => void,
  customFields?: CustomFieldRegistry,
): React.ReactNode {
  const props: FieldComponentProps = { field, value, error, touched, onChange, onBlur }

  if (field.type === 'custom' && customFields?.[field.component]) {
    const CustomComponent = customFields[field.component]!
    return <CustomComponent {...props} />
  }

  switch (field.type) {
    case 'text':
    case 'email':
    case 'password':
    case 'url':
    case 'phone':
      return <DefaultTextField {...props} />
    case 'number':
      return <DefaultNumberField {...props} />
    case 'textarea':
      return <DefaultTextareaField {...props} />
    case 'select':
      return <DefaultSelectField {...props} />
    case 'checkbox':
      return <DefaultCheckboxField {...props} />
    case 'checkbox-group':
      return <DefaultCheckboxGroupField {...props} />
    case 'radio':
      return <DefaultRadioField {...props} />
    case 'switch':
      return <DefaultSwitchField {...props} />
    case 'date':
    case 'time':
      return <DefaultDateField {...props} />
    case 'file':
      return <DefaultFileField {...props} />
    case 'hidden':
      return (
        <input
          key={field.name}
          type="hidden"
          name={field.name}
          value={typeof value === 'string' ? value : String(value ?? '')}
        />
      )
    default:
      return <DefaultTextField {...props} />
  }
}

// ─── DynamicForm Component ────────────────────────────────────────────────────

/**
 * DynamicForm renders a complete form from a JSON/TypeScript schema.
 *
 * @example
 * ```tsx
 * <DynamicForm
 *   schema={{
 *     fields: [
 *       { name: 'email', type: 'email', label: 'Email', validation: { required: true, email: true } }
 *     ]
 *   }}
 *   onSubmit={(data) => console.log(data)}
 * />
 * ```
 */
export function DynamicForm({
  schema,
  initialValues,
  onSubmit,
  onChange,
  validationAdapter,
  customFields,
  className,
  disabled = false,
  loading = false,
  serverErrors,
  onDirtyChange,
}: DynamicFormProps) {
  const allFields = getAllFields(schema)
  const isMultiStep = Boolean(schema.steps && schema.steps.length > 0)
  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  const initialRef = useRef<Record<string, unknown>>({
    ...buildInitialValues(allFields),
    ...initialValues,
  })
  const [values, setValues] = useState<Record<string, unknown>>(initialRef.current)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [submitting, setSubmitting] = useState(false)
  const submitAttempted = useRef(false)

  const currentStep = isMultiStep ? schema.steps![currentStepIndex] : undefined
  const activeFields = currentStep ? currentStep.fields : allFields
  const mergedErrors = serverErrors ? { ...errors, ...serverErrors } : errors

  const handleChange = useCallback(
    (name: string, value: unknown) => {
      setValues((prev) => {
        const next = { ...prev, [name]: value }
        onChange?.(name, value, next)
        if (onDirtyChange) {
          const isDirty = Object.keys(next).some((k) => next[k] !== initialRef.current[k])
          onDirtyChange(isDirty)
        }
        return next
      })
      // Clear error on change if already submitted
      if (submitAttempted.current) {
        const field = allFields.find((f) => f.name === name)
        if (field) {
          validateField(field, value, values).then((err) => {
            setErrors((prev) => {
              const next = { ...prev }
              if (err) next[name] = err
              else delete next[name]
              return next
            })
          })
        }
      }
    },
    [onChange, onDirtyChange, allFields, values],
  )

  const handleBlur = useCallback(
    (name: string, value: unknown) => {
      setTouched((prev) => ({ ...prev, [name]: true }))
      const field = allFields.find((f) => f.name === name)
      if (field) {
        validateField(field, value, values).then((err) => {
          setErrors((prev) => {
            const next = { ...prev }
            if (err) next[name] = err
            else delete next[name]
            return next
          })
        })
      }
    },
    [allFields, values],
  )

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      submitAttempted.current = true

      // Mark all visible fields as touched
      const visibleFields = getVisibleFields(allFields, values)
      setTouched(Object.fromEntries(visibleFields.map((f) => [f.name, true])))

      let formErrors: Record<string, string> = {}

      if (validationAdapter) {
        const result = await validationAdapter.validate(schema, values)
        if (!result.success) {
          formErrors = Object.fromEntries(result.errors.map((e) => [e.field, e.message]))
        }
      } else {
        formErrors = await validateAllFields(allFields, values)
      }

      setErrors(formErrors)

      if (Object.keys(formErrors).length > 0) return

      setSubmitting(true)
      try {
        await onSubmit(values)
      } finally {
        setSubmitting(false)
      }
    },
    [allFields, values, validationAdapter, schema, onSubmit],
  )

  const handleNextStep = useCallback(async () => {
    if (!currentStep) return
    const stepVisible = getVisibleFields(currentStep.fields, values)
    setTouched((prev) => ({
      ...prev,
      ...Object.fromEntries(stepVisible.map((f) => [f.name, true])),
    }))
    if (currentStep.validate !== false) {
      const stepErrors = await validateAllFields(currentStep.fields, values)
      setErrors((prev) => ({ ...prev, ...stepErrors }))
      if (Object.keys(stepErrors).length > 0) return
    }
    setCurrentStepIndex((i) => Math.min(i + 1, (schema.steps?.length ?? 1) - 1))
  }, [currentStep, values, schema.steps])

  const visibleFields = getVisibleFields(activeFields, values)
  const isLoading = submitting || loading
  const isLastStep = !isMultiStep || currentStepIndex === (schema.steps?.length ?? 1) - 1

  return (
    <form onSubmit={handleSubmit} className={className} noValidate aria-label={schema.title}>
      {schema.title && <h2 className="orbit-form-title">{schema.title}</h2>}
      {schema.description && <p className="orbit-form-description">{schema.description}</p>}

      {isMultiStep && currentStep && (
        <div className="orbit-form-step-header" data-step={currentStepIndex + 1}>
          <span className="orbit-form-step-indicator">
            Step {currentStepIndex + 1} of {schema.steps!.length}
          </span>
          <h3 className="orbit-form-step-title">{currentStep.title}</h3>
          {currentStep.description && (
            <p className="orbit-form-step-description">{currentStep.description}</p>
          )}
        </div>
      )}

      <div className="orbit-form-fields">
        {visibleFields.map((field) =>
          React.cloneElement(
            renderField(
              field,
              values[field.name],
              mergedErrors[field.name],
              touched[field.name] || Boolean(serverErrors?.[field.name]),
              (value) => handleChange(field.name, value),
              () => handleBlur(field.name, values[field.name]),
              customFields,
            ) as React.ReactElement,
            { key: field.name },
          ),
        )}
      </div>

      <div className="orbit-form-actions">
        {isMultiStep && currentStepIndex > 0 && (
          <button
            type="button"
            disabled={isLoading || disabled}
            onClick={() => setCurrentStepIndex((i) => Math.max(0, i - 1))}
            className="orbit-btn orbit-btn--secondary"
          >
            Previous
          </button>
        )}
        {schema.showReset && (
          <button
            type="button"
            disabled={isLoading || disabled}
            onClick={() => {
              setValues(buildInitialValues(allFields))
              setErrors({})
              setTouched({})
              setCurrentStepIndex(0)
              submitAttempted.current = false
              onDirtyChange?.(false)
            }}
            className="orbit-btn orbit-btn--secondary"
          >
            {schema.resetLabel ?? 'Reset'}
          </button>
        )}
        {!isLastStep ? (
          <button
            type="button"
            disabled={isLoading || disabled}
            onClick={handleNextStep}
            className="orbit-btn orbit-btn--primary"
          >
            Next
          </button>
        ) : (
          <button
            type="submit"
            disabled={isLoading || disabled}
            aria-busy={isLoading}
            className="orbit-btn orbit-btn--primary"
          >
            {isLoading ? 'Submitting…' : (schema.submitLabel ?? 'Submit')}
          </button>
        )}
      </div>
    </form>
  )
}
