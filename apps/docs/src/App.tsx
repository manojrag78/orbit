import React, { useState } from 'react'
import { Button, Badge, Card, CardHeader, CardTitle, CardContent } from '@orbit-ui/react'

const SECTIONS = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    body: 'ORBIT is a TypeScript-first UI component ecosystem with reusable primitives, a schema-driven form engine, Storybook docs, and automated CI/CD.',
    code: 'npm install @orbit-ui/react @orbit-ui/themes',
  },
  {
    id: 'dynamic-forms',
    title: 'Dynamic Forms',
    body: 'Generate complete multi-step, conditional, validated forms from JSON or TypeScript schemas using @orbit-ui/forms and @orbit-ui/validation (Zod, Yup, Valibot, or native).',
    code: `import { DynamicForm } from '@orbit-ui/forms'\n\n<DynamicForm schema={formSchema} onSubmit={handleSubmit} />`,
  },
  {
    id: 'frameworks',
    title: 'Framework Integrations',
    body: 'Use @orbit-ui/react in React & Next.js App Router, or @orbit-ui/astro for zero-JS Astro components.',
    code: `import Button from '@orbit-ui/astro/Button.astro'`,
  },
  {
    id: 'migration',
    title: 'Migration Guide',
    body: 'Migrating from Radix/Shadcn or Mantine? Import @orbit-ui/themes/base.css at your app root and replace primitives with @orbit-ui/react exports.',
    code: `import '@orbit-ui/themes/base.css'\nimport { Button, Dialog, Table } from '@orbit-ui/react'`,
  },
] as const

export function App() {
  const [activeId, setActiveId] = useState<string>('getting-started')
  const active = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0]

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: '100vh', fontFamily: 'var(--font-sans)' }}>
      <aside style={{ borderRight: '1px solid hsl(var(--border))', padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <strong style={{ fontSize: '1.25rem' }}>ORBIT</strong>
          <Badge variant="success">v0.1.0</Badge>
        </div>
        <nav aria-label="Documentation navigation" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {SECTIONS.map((s) => (
            <Button
              key={s.id}
              variant={activeId === s.id ? 'secondary' : 'ghost'}
              style={{ justifyContent: 'flex-start' }}
              onClick={() => setActiveId(s.id)}
            >
              {s.title}
            </Button>
          ))}
        </nav>
      </aside>

      <main style={{ padding: '2.5rem', maxWidth: 800 }}>
        <Card>
          <CardHeader>
            <CardTitle>{active.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p style={{ marginBottom: '1rem', lineHeight: 1.6 }}>{active.body}</p>
            <pre
              style={{
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                background: 'hsl(var(--muted))',
                overflow: 'auto',
                fontSize: '0.875rem',
              }}
            >
              <code>{active.code}</code>
            </pre>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
