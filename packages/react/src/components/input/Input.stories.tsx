import { Input, Label } from '@orbit-ui/react'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Enter text…',
  },
}

export const WithLabel: Story = {
  render: () => (
    <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Label htmlFor="story-email">Email</Label>
      <Input id="story-email" type="email" placeholder="you@orbit-ui.dev" />
    </div>
  ),
}

export const ErrorState: Story = {
  args: {
    placeholder: 'Invalid input',
    error: true,
    defaultValue: 'bad@',
  },
}
