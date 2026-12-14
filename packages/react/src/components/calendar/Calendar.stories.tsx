import { Calendar, DatePicker } from '@orbit-ui/react'
import * as React from 'react'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Calendar> = {
  title: 'Components/Calendar',
  component: Calendar,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

function DefaultDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return <Calendar selected={date} onSelect={setDate} />
}

function PickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>()
  return <DatePicker value={date} onChange={setDate} />
}

export const Default: Story = {
  render: () => <DefaultDemo />,
}

export const Picker: Story = {
  render: () => <PickerDemo />,
}
