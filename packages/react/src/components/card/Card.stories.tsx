import type { Meta, StoryObj } from '@storybook/react'

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@orbit-ui/react'
import { Button } from '@orbit-ui/react'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Cards are surfaces that display content and actions on a single topic.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card style={{ width: 380 }}>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card content area. Add any content you want here.</p>
      </CardContent>
      <CardFooter style={{ justifyContent: 'flex-end', gap: '0.5rem' }}>
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  ),
}

export const Simple: Story = {
  render: () => (
    <Card style={{ width: 320, padding: '1.5rem' }}>
      <p>A simple card with direct content.</p>
    </Card>
  ),
}
