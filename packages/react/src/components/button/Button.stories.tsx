import { ChevronRightIcon, PlusIcon, SearchIcon } from '@orbit-ui/icons'
import { Button } from '@orbit-ui/react'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The **Button** component is a fundamental interactive element that initiates actions.

It wraps a native \`<button>\` element and extends it with variants, sizes, icons, and a loading state.

## Features
- 6 visual variants
- 6 preset sizes (including a square icon size)
- Loading state with spinner and \`aria-busy\`
- Left and right icon slots that scale with the button size
- Accessible icon-only mode via \`iconOnly\`
- Full keyboard accessibility
- \`asChild\` prop for integration with links and routers

## Icon-only usage
Provide an accessible name with \`aria-label\` (or string children):

\`\`\`tsx
<Button iconOnly aria-label="Add item" leftIcon={<PlusIcon />} />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'md', 'lg', 'xl', 'icon'],
      description: 'Preset size of the button',
    },
    iconOnly: {
      control: 'boolean',
      description: 'Render a square icon-only button (requires an accessible name)',
    },
    leftIcon: {
      control: false,
      description: 'Decorative icon rendered before the label',
    },
    rightIcon: {
      control: false,
      description: 'Decorative icon rendered after the label',
    },
    loading: {
      control: 'boolean',
      description: 'Show loading spinner and disable button',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the button',
    },
    children: {
      control: 'text',
      description: 'Button label',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'default',
    size: 'default',
  },
}

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: { story: 'All available button variants.' },
    },
  },
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: { story: 'All available button sizes.' },
    },
  },
}

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Button leftIcon={<PlusIcon />}>Create</Button>
      <Button variant="outline" rightIcon={<ChevronRightIcon />}>
        Next
      </Button>
      <Button variant="secondary" leftIcon={<SearchIcon />} rightIcon={<ChevronRightIcon />}>
        Search
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: { story: 'Decorative icons can be passed to either side of the label.' },
    },
  },
}

export const IconOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Button iconOnly aria-label="Add item" leftIcon={<PlusIcon />} />
      <Button iconOnly variant="outline" aria-label="Search" leftIcon={<SearchIcon />} />
      <Button
        iconOnly
        size="sm"
        variant="secondary"
        aria-label="Next"
        rightIcon={<ChevronRightIcon />}
      />
      <Button
        iconOnly
        size="lg"
        variant="destructive"
        aria-label="Remove item"
        leftIcon={<PlusIcon />}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Icon-only buttons stay square and must provide an accessible name via `aria-label`, `aria-labelledby`, or string children.',
      },
    },
  },
}

export const LoadingIconOnly: Story = {
  render: () => <Button iconOnly loading aria-label="Refreshing" leftIcon={<PlusIcon />} />,
  parameters: {
    docs: {
      description: {
        story: 'Loading icon-only buttons keep their accessible name and show a spinner.',
      },
    },
  },
}

export const AsChild: Story = {
  render: () => (
    <Button asChild variant="outline">
      <a href="https://example.com">Open documentation</a>
    </Button>
  ),
  parameters: {
    docs: {
      description: { story: 'Use `asChild` to compose links and router components.' },
    },
  },
}

export const Loading: Story = {
  args: {
    children: 'Saving…',
    loading: true,
    variant: 'default',
  },
  parameters: {
    docs: {
      description: { story: 'Loading state disables the button and shows a spinner.' },
    },
  },
}

export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
  },
}

export const Destructive: Story = {
  args: {
    children: 'Delete Account',
    variant: 'destructive',
  },
}
