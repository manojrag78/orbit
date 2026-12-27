# Contributing to ORBIT

## Prerequisites

- Node.js >= 20 (see `.nvmrc`)
- pnpm >= 9 (see `packageManager` in `package.json`)

## Setup

```bash
git clone https://github.com/<your-org>/orbit.git
cd orbit
pnpm install
pnpm build
```

## Development

```bash
pnpm dev          # Run dev tasks
pnpm storybook    # Run Storybook
pnpm test         # Run tests
pnpm lint         # Run ESLint
pnpm typecheck    # Run TypeScript checks
pnpm format:check # Check formatting
```

## Making changes

1. Create a branch from `main`.
2. Make your changes with tests where applicable.
3. Run `pnpm lint`, `pnpm typecheck`, and `pnpm test` locally.
4. Add a changeset for user-facing package changes:

```bash
pnpm changeset
```

5. Commit using Conventional Commits (for example: `feat(react): add tooltip variant`).
6. Open a pull request.

## Pull requests

- PRs should pass CI (format, lint, typecheck, tests, build).
- Keep changes scoped and include documentation updates when behavior changes.
