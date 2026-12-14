import React, { useState } from 'react'
import type { FormField, FormSchema, FieldType } from '@orbit-ui/form-engine'
import { DynamicForm } from '@orbit-ui/forms'

const FIELD_PALETTE: Array<{ type: FieldType; label: string }> = [
  { type: 'text', label: 'Text' },
  { type: 'email', label: 'Email' },
  { type: 'password', label: 'Password' },
  { type: 'number', label: 'Number' },
  { type: 'textarea', label: 'Textarea' },
  { type: 'select', label: 'Select' },
  { type: 'checkbox', label: 'Checkbox' },
  { type: 'radio', label: 'Radio' },
  { type: 'switch', label: 'Switch' },
  { type: 'date', label: 'Date' },
  { type: 'file', label: 'File Upload' },
]

function createDefaultField(type: FieldType, index: number): FormField {
  const name = `${type}_${index + 1}`
  const base = {
    name,
    label: `${type.charAt(0).toUpperCase() + type.slice(1)} ${index + 1}`,
    placeholder: `Enter ${type}...`,
  }
  if (type === 'select' || type === 'radio') {
    return {
      ...base,
      type,
      options: [
        { label: 'Option 1', value: 'option_1' },
        { label: 'Option 2', value: 'option_2' },
      ],
    } as FormField
  }
  return { ...base, type } as FormField
}

function generateReactCode(schema: FormSchema): string {
  return `import { DynamicForm } from '@orbit-ui/forms'
import type { FormSchema } from '@orbit-ui/form-engine'

const formSchema: FormSchema = ${JSON.stringify(schema, null, 2)}

export function GeneratedForm() {
  return (
    <DynamicForm
      schema={formSchema}
      onSubmit={(data) => console.log('Submitted:', data)}
    />
  )
}
`
}

export function App() {
  const [schema, setSchema] = useState<FormSchema>({
    title: 'Contact Form',
    description: 'Built with ORBIT Form Builder',
    fields: [
      {
        name: 'fullName',
        type: 'text',
        label: 'Full Name',
        placeholder: 'Jane Doe',
        validation: { required: true },
      },
      {
        name: 'email',
        type: 'email',
        label: 'Email',
        placeholder: 'jane@example.com',
        validation: { required: true, email: true },
      },
    ],
    submitLabel: 'Submit',
  })
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0)
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop')
  const [exportMode, setExportMode] = useState<'preview' | 'json' | 'ts' | 'react'>('preview')
  const [importText, setImportText] = useState('')
  const [dragIndex, setDragIndex] = useState<number | null>(null)

  const fields = schema.fields ?? []
  const selectedField = selectedIndex !== null ? fields[selectedIndex] : undefined

  const addField = (type: FieldType) => {
    const next = [...fields, createDefaultField(type, fields.length)]
    setSchema({ ...schema, fields: next })
    setSelectedIndex(next.length - 1)
  }

  const removeField = (idx: number) => {
    const next = fields.filter((_, i) => i !== idx)
    setSchema({ ...schema, fields: next })
    setSelectedIndex(null)
  }

  const moveField = (from: number, to: number) => {
    if (to < 0 || to >= fields.length) return
    const next = [...fields]
    const [moved] = next.splice(from, 1)
    if (moved) next.splice(to, 0, moved)
    setSchema({ ...schema, fields: next })
    setSelectedIndex(to)
  }

  const updateSelected = (patch: Partial<FormField>) => {
    if (selectedIndex === null) return
    const next = fields.map((f, i) => (i === selectedIndex ? ({ ...f, ...patch } as FormField) : f))
    setSchema({ ...schema, fields: next })
  }

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importText) as FormSchema
      if (parsed && Array.isArray(parsed.fields)) {
        setSchema(parsed)
        setSelectedIndex(0)
        setImportText('')
      }
    } catch {
      // ignore invalid JSON
    }
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 280px', minHeight: '100vh' }}>
      {/* Left: Field Palette */}
      <aside style={{ borderRight: '1px solid hsl(var(--border))', padding: '1rem' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>
          Field Palette
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {FIELD_PALETTE.map((item) => (
            <button
              key={item.type}
              type="button"
              onClick={() => addField(item.type)}
              style={{
                padding: '0.5rem 0.75rem',
                textAlign: 'left',
                borderRadius: 'var(--radius-md)',
                border: '1px solid hsl(var(--border))',
                background: 'hsl(var(--card))',
                color: 'hsl(var(--foreground))',
                cursor: 'pointer',
              }}
            >
              + {item.label}
            </button>
          ))}
        </div>
      </aside>

      {/* Center: Canvas & Preview */}
      <main style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>ORBIT Form Builder</h1>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {(['preview', 'json', 'ts', 'react'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setExportMode(mode)}
                className={`orbit-btn ${exportMode === mode ? 'orbit-btn--primary' : 'orbit-btn--secondary'}`}
              >
                {mode.toUpperCase()}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setViewport(viewport === 'desktop' ? 'mobile' : 'desktop')}
              className="orbit-btn orbit-btn--secondary"
            >
              {viewport === 'desktop' ? 'Mobile View' : 'Desktop View'}
            </button>
          </div>
        </header>

        {/* Field List (Drag & Drop + Reorder) */}
        <section
          aria-label="Form fields"
          style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
          {fields.map((field, idx) => (
            <div
              key={`${field.name}-${idx}`}
              draggable
              onDragStart={() => setDragIndex(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIndex !== null && dragIndex !== idx) {
                  moveField(dragIndex, idx)
                }
                setDragIndex(null)
              }}
              onClick={() => setSelectedIndex(idx)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                border:
                  selectedIndex === idx
                    ? '2px solid hsl(var(--primary))'
                    : '1px solid hsl(var(--border))',
                cursor: 'pointer',
              }}
            >
              <span>
                <strong>{field.label || field.name}</strong>{' '}
                <small style={{ color: 'hsl(var(--muted-foreground))' }}>({field.type})</small>
              </span>
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    moveField(idx, idx - 1)
                  }}
                  aria-label="Move up"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    moveField(idx, idx + 1)
                  }}
                  aria-label="Move down"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeField(idx)
                  }}
                  aria-label="Remove field"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* Preview / Export Area */}
        <section
          style={{
            marginTop: '1rem',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid hsl(var(--border))',
            maxWidth: viewport === 'mobile' ? '375px' : '100%',
            width: '100%',
            marginInline: viewport === 'mobile' ? 'auto' : undefined,
          }}
        >
          {exportMode === 'preview' && (
            <DynamicForm
              schema={schema}
              onSubmit={(data) => alert(JSON.stringify(data, null, 2))}
            />
          )}
          {exportMode === 'json' && (
            <pre style={{ overflow: 'auto', fontSize: '0.8rem' }}>
              {JSON.stringify(schema, null, 2)}
            </pre>
          )}
          {exportMode === 'ts' && (
            <pre style={{ overflow: 'auto', fontSize: '0.8rem' }}>
              {`import type { FormSchema } from '@orbit-ui/form-engine'\n\nexport const formSchema: FormSchema = ${JSON.stringify(schema, null, 2)}`}
            </pre>
          )}
          {exportMode === 'react' && (
            <pre style={{ overflow: 'auto', fontSize: '0.8rem' }}>{generateReactCode(schema)}</pre>
          )}
        </section>
      </main>

      {/* Right: Properties & Import */}
      <aside style={{ borderLeft: '1px solid hsl(var(--border))', padding: '1rem' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Properties</h2>
        {selectedField ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <label className="orbit-field">
              <span className="orbit-label">Name</span>
              <input
                className="orbit-input"
                value={selectedField.name}
                onChange={(e) => updateSelected({ name: e.target.value })}
              />
            </label>
            <label className="orbit-field">
              <span className="orbit-label">Label</span>
              <input
                className="orbit-input"
                value={selectedField.label ?? ''}
                onChange={(e) => updateSelected({ label: e.target.value })}
              />
            </label>
            <label className="orbit-field">
              <span className="orbit-label">Placeholder</span>
              <input
                className="orbit-input"
                value={selectedField.placeholder ?? ''}
                onChange={(e) => updateSelected({ placeholder: e.target.value })}
              />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                checked={Boolean(selectedField.validation?.required)}
                onChange={(e) =>
                  updateSelected({
                    validation: { ...selectedField.validation, required: e.target.checked },
                  })
                }
              />
              <span>Required</span>
            </label>
          </div>
        ) : (
          <p style={{ fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))' }}>
            Select a field to edit its properties.
          </p>
        )}

        <hr style={{ margin: '1.5rem 0', borderColor: 'hsl(var(--border))' }} />
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>
          Import JSON Schema
        </h3>
        <textarea
          className="orbit-textarea"
          rows={4}
          style={{ width: '100%', boxSizing: 'border-box' }}
          placeholder='{"fields": [...]}'
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
        />
        <button
          type="button"
          onClick={handleImport}
          className="orbit-btn orbit-btn--secondary"
          style={{ marginTop: '0.5rem', width: '100%' }}
        >
          Import Schema
        </button>
      </aside>
    </div>
  )
}
