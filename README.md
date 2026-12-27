# ORBIT

> **Build beautifully. Ship confidently.**

ORBIT is a production-grade, open-source UI component ecosystem built with TypeScript, React, and Vite. It provides reusable components, a powerful dynamic form engine, Storybook integration, and automated CI/CD pipelines.

## Packages

| Package                 | Description             | Version                                                                                                       |
| ----------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| `@orbit-ui/react`       | React component library | [![npm](https://img.shields.io/npm/v/@orbit-ui/react)](https://npmjs.com/package/@orbit-ui/react)             |
| `@orbit-ui/forms`       | Dynamic form renderer   | [![npm](https://img.shields.io/npm/v/@orbit-ui/forms)](https://npmjs.com/package/@orbit-ui/forms)             |
| `@orbit-ui/form-engine` | Form schema engine      | [![npm](https://img.shields.io/npm/v/@orbit-ui/form-engine)](https://npmjs.com/package/@orbit-ui/form-engine) |
| `@orbit-ui/tokens`      | Design tokens           | [![npm](https://img.shields.io/npm/v/@orbit-ui/tokens)](https://npmjs.com/package/@orbit-ui/tokens)           |
| `@orbit-ui/themes`      | Theme system            | [![npm](https://img.shields.io/npm/v/@orbit-ui/themes)](https://npmjs.com/package/@orbit-ui/themes)           |
| `@orbit-ui/icons`       | Icon system             | [![npm](https://img.shields.io/npm/v/@orbit-ui/icons)](https://npmjs.com/package/@orbit-ui/icons)             |
| `@orbit-ui/hooks`       | React hooks             | [![npm](https://img.shields.io/npm/v/@orbit-ui/hooks)](https://npmjs.com/package/@orbit-ui/hooks)             |
| `@orbit-ui/validation`  | Validation adapters     | [![npm](https://img.shields.io/npm/v/@orbit-ui/validation)](https://npmjs.com/package/@orbit-ui/validation)   |
| `@orbit-ui/core`        | Core utilities          | [![npm](https://img.shields.io/npm/v/@orbit-ui/core)](https://npmjs.com/package/@orbit-ui/core)               |
| `@orbit-ui/testing`     | Test utilities          | [![npm](https://img.shields.io/npm/v/@orbit-ui/testing)](https://npmjs.com/package/@orbit-ui/testing)         |

## Quick Start

```bash
npm install @orbit-ui/react @orbit-ui/themes
```

```tsx
import { Button, Card } from '@orbit-ui/react'
import '@orbit-ui/themes/base.css'

export function App() {
  return (
    <Card>
      <Button variant="primary" size="md">
        Hello ORBIT
      </Button>
    </Card>
  )
}
```

## Dynamic Forms

```bash
npm install @orbit-ui/forms @orbit-ui/validation
```

```tsx
import { DynamicForm } from '@orbit-ui/forms'
import { zodAdapter } from '@orbit-ui/validation/zod'
import { z } from 'zod'

const schema = {
  fields: [
    { name: 'fullName', type: 'text', label: 'Full Name', required: true },
    { name: 'email', type: 'email', label: 'Email', required: true },
    {
      name: 'role',
      type: 'select',
      label: 'Role',
      options: [
        { label: 'Developer', value: 'developer' },
        { label: 'Designer', value: 'designer' },
      ],
    },
  ],
}

const validationSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
})

export function ContactForm() {
  return (
    <DynamicForm
      schema={schema}
      validationSchema={zodAdapter(validationSchema)}
      onSubmit={(data) => console.log(data)}
    />
  )
}
```

## Development

### Prerequisites

- Node.js >= 20
- pnpm >= 9

### Setup

```bash
git clone https://github.com/<your-org>/orbit.git
cd orbit
pnpm install
pnpm build
```

### Development

```bash
pnpm dev              # Start all dev servers
pnpm storybook        # Open Storybook
pnpm test             # Run all tests
pnpm lint             # Run ESLint
pnpm typecheck        # TypeScript check
```

### Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Commit with conventional commits: `git commit -m "feat(react): add new button variant"`
4. Open a pull request

All PRs must pass CI checks before merging.

## License

MIT © ORBIT Contributors
