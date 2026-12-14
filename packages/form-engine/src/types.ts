// Core field types supported by the ORBIT form engine
export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'textarea'
  | 'select'
  | 'multi-select'
  | 'checkbox'
  | 'checkbox-group'
  | 'radio'
  | 'switch'
  | 'date'
  | 'date-range'
  | 'time'
  | 'file'
  | 'url'
  | 'phone'
  | 'hidden'
  | 'custom'

export type FieldOption = {
  label: string
  value: string | number | boolean
  disabled?: boolean
  description?: string
}

export type ConditionOperator =
  'eq' | 'neq' | 'gt' | 'lt' | 'gte' | 'lte' | 'includes' | 'not_includes' | 'empty' | 'not_empty'

export type Condition = {
  field: string
  operator: ConditionOperator
  value?: unknown
}

export type ConditionalLogic = {
  /**
   * Show field when ALL conditions match ('and') or ANY condition matches ('or')
   */
  mode?: 'and' | 'or'
  conditions: Condition[]
  action?: 'show' | 'hide' | 'enable' | 'disable'
}

export type FieldValidation = {
  required?: boolean | string
  minLength?: number | { value: number; message: string }
  maxLength?: number | { value: number; message: string }
  min?: number | { value: number; message: string }
  max?: number | { value: number; message: string }
  pattern?: string | { value: string; message: string }
  email?: boolean | string
  url?: boolean | string
  custom?: (
    value: unknown,
    formValues: Record<string, unknown>,
  ) => string | null | undefined | Promise<string | null | undefined>
}

export type BaseField = {
  /** Unique field name (used as form data key) */
  name: string
  /** Display label */
  label?: string
  /** Placeholder text */
  placeholder?: string
  /** Help text shown below the field */
  description?: string
  /** Default value */
  defaultValue?: unknown
  /** Whether field is disabled */
  disabled?: boolean
  /** Whether field is read-only */
  readOnly?: boolean
  /** CSS class applied to the field wrapper */
  className?: string
  /** Column span (1–12) for grid layouts */
  col?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
  /** Validation rules */
  validation?: FieldValidation
  /** Conditional display logic */
  conditional?: ConditionalLogic
  /** Auto-focus this field on render */
  autoFocus?: boolean
}

export type TextField = BaseField & {
  type: 'text' | 'email' | 'password' | 'url' | 'phone'
  inputMode?: 'text' | 'email' | 'url' | 'tel'
}

export type NumberField = BaseField & {
  type: 'number'
  step?: number
}

export type TextareaField = BaseField & {
  type: 'textarea'
  rows?: number
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'
}

export type SelectField = BaseField & {
  type: 'select'
  options: FieldOption[]
  /** Load options asynchronously */
  loadOptions?: (query: string) => Promise<FieldOption[]>
}

export type MultiSelectField = BaseField & {
  type: 'multi-select'
  options: FieldOption[]
  maxItems?: number
}

export type CheckboxField = BaseField & {
  type: 'checkbox'
  checkboxLabel?: string
}

export type CheckboxGroupField = BaseField & {
  type: 'checkbox-group'
  options: FieldOption[]
  orientation?: 'horizontal' | 'vertical'
}

export type RadioField = BaseField & {
  type: 'radio'
  options: FieldOption[]
  orientation?: 'horizontal' | 'vertical'
}

export type SwitchField = BaseField & {
  type: 'switch'
  switchLabel?: string
}

export type DateField = BaseField & {
  type: 'date' | 'time'
  min?: string
  max?: string
}

export type DateRangeField = BaseField & {
  type: 'date-range'
}

export type FileField = BaseField & {
  type: 'file'
  accept?: string
  multiple?: boolean
  maxSize?: number
}

export type HiddenField = BaseField & {
  type: 'hidden'
}

export type CustomField = BaseField & {
  type: 'custom'
  /** Custom renderer component name or key registered in the field registry */
  component: string
  /** Additional props passed to the custom component */
  props?: Record<string, unknown>
}

/** Union of all field types */
export type FormField =
  | TextField
  | NumberField
  | TextareaField
  | SelectField
  | MultiSelectField
  | CheckboxField
  | CheckboxGroupField
  | RadioField
  | SwitchField
  | DateField
  | DateRangeField
  | FileField
  | HiddenField
  | CustomField

/** A form step (for multi-step forms) */
export type FormStep = {
  id: string
  title: string
  description?: string
  fields: FormField[]
  /** Validate step before proceeding */
  validate?: boolean
}

/** Top-level form schema */
export type FormSchema = {
  /** Form identifier */
  id?: string
  /** Form title */
  title?: string
  /** Form description */
  description?: string
  /** Fields (flat form) */
  fields?: FormField[]
  /** Steps (multi-step form) */
  steps?: FormStep[]
  /** Column layout (1–4) */
  columns?: 1 | 2 | 3 | 4
  /** Submit button label */
  submitLabel?: string
  /** Reset button label */
  resetLabel?: string
  /** Show reset button */
  showReset?: boolean
}
