import { DynamicForm } from '@orbit-ui/forms'
import { expect, userEvent, within } from '@storybook/test'

import type { Meta, StoryObj } from '@storybook/react'


const meta: Meta<typeof DynamicForm> = {
  title: 'Forms/DynamicForm',
  component: DynamicForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
**DynamicForm** renders a complete form from a JSON/TypeScript schema.

It supports all standard field types, conditional logic, validation, multi-step forms, and custom field components.
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const BasicForm: Story = {
  args: {
    schema: {
      title: 'Contact Us',
      description: 'Fill out the form below and we will get back to you.',
      fields: [
        {
          name: 'fullName',
          type: 'text',
          label: 'Full Name',
          placeholder: 'John Doe',
          validation: { required: true, minLength: 2 },
        },
        {
          name: 'email',
          type: 'email',
          label: 'Email Address',
          placeholder: 'john@example.com',
          validation: { required: true, email: true },
        },
        {
          name: 'message',
          type: 'textarea',
          label: 'Message',
          placeholder: 'Your message…',
          validation: { required: true, minLength: 10 },
        },
      ],
      submitLabel: 'Send Message',
    },
    onSubmit: (data: Record<string, unknown>) => console.log('Submitted:', data),
  },
}

export const WithSelectAndConditional: Story = {
  args: {
    schema: {
      fields: [
        {
          name: 'role',
          type: 'select',
          label: 'Your Role',
          options: [
            { label: 'Developer', value: 'developer' },
            { label: 'Designer', value: 'designer' },
            { label: 'Manager', value: 'manager' },
          ],
          validation: { required: true },
        },
        {
          name: 'githubUrl',
          type: 'url',
          label: 'GitHub Profile',
          placeholder: 'https://github.com/username',
          conditional: {
            conditions: [{ field: 'role', operator: 'eq', value: 'developer' }],
          },
        },
        {
          name: 'portfolioUrl',
          type: 'url',
          label: 'Portfolio URL',
          placeholder: 'https://yourportfolio.com',
          conditional: {
            conditions: [{ field: 'role', operator: 'eq', value: 'designer' }],
          },
        },
      ],
      submitLabel: 'Continue',
    },
    onSubmit: (data: Record<string, unknown>) => console.log('Submitted:', data),
  },
}

export const InteractionTest: Story = {
  args: {
    schema: {
      fields: [{ name: 'name', type: 'text', label: 'Name', validation: { required: true } }],
      submitLabel: 'Submit',
    },
    onSubmit: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // Try to submit empty form — should show error
    const submitBtn = canvas.getByRole('button', { name: /submit/i })
    await userEvent.click(submitBtn)

    const error = await canvas.findByRole('alert')
    await expect(error).toBeInTheDocument()

    // Fill in the name field
    const nameInput = canvas.getByLabelText(/name/i)
    await userEvent.type(nameInput, 'John Doe')

    // Error should clear
    await userEvent.click(submitBtn)
  },
}
