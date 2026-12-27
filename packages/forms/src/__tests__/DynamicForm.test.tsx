import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'

import { DynamicForm } from '../DynamicForm.js'

import type { FormSchema } from '@orbit-ui/form-engine'
import type { ValidationAdapter } from '@orbit-ui/validation'

describe('DynamicForm', () => {
  it('renders fields from schema and submits valid data', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const schema: FormSchema = {
      title: 'Signup',
      fields: [
        { name: 'fullName', type: 'text', label: 'Full Name', validation: { required: true } },
        {
          name: 'email',
          type: 'email',
          label: 'Email',
          validation: { required: true, email: true },
        },
      ],
    }

    render(<DynamicForm schema={schema} onSubmit={onSubmit} />)

    expect(screen.getByText('Signup')).toBeInTheDocument()
    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com')
    await user.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        fullName: 'Jane Doe',
        email: 'jane@example.com',
      })
    })
  })

  it('shows validation errors and blocks submit on invalid data', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const schema: FormSchema = {
      fields: [
        {
          name: 'fullName',
          type: 'text',
          label: 'Full Name',
          validation: { required: 'Name required' },
        },
      ],
    }

    render(<DynamicForm schema={schema} onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: /submit/i }))

    expect(await screen.findByText('Name required')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('toggles conditional fields dynamically', async () => {
    const user = userEvent.setup()
    const schema: FormSchema = {
      fields: [
        {
          name: 'role',
          type: 'select',
          label: 'Role',
          options: [
            { label: 'Developer', value: 'developer' },
            { label: 'Designer', value: 'designer' },
          ],
        },
        {
          name: 'github',
          type: 'url',
          label: 'GitHub URL',
          conditional: {
            conditions: [{ field: 'role', operator: 'eq', value: 'developer' }],
          },
        },
      ],
    }

    render(<DynamicForm schema={schema} onSubmit={vi.fn()} />)
    expect(screen.queryByLabelText(/github url/i)).not.toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText(/role/i), 'developer')
    expect(screen.getByLabelText(/github url/i)).toBeInTheDocument()
  })

  it('supports external validationAdapter', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const schema: FormSchema = {
      fields: [{ name: 'username', type: 'text', label: 'Username' }],
    }
    const min4Adapter: ValidationAdapter = {
      async validate(_s, data) {
        const val = (data as Record<string, unknown>).username
        if (typeof val !== 'string' || val.length < 4) {
          return { success: false, errors: [{ field: 'username', message: 'Min 4 chars' }] }
        }
        return { success: true, data }
      },
      async validateField() {
        return null
      },
    }

    render(<DynamicForm schema={schema} validationAdapter={min4Adapter} onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText(/username/i), 'abc')
    await user.click(screen.getByRole('button', { name: /submit/i }))
    expect(await screen.findByText('Min 4 chars')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('resets form values when reset button is clicked', async () => {
    const user = userEvent.setup()
    const schema: FormSchema = {
      showReset: true,
      fields: [{ name: 'title', type: 'text', label: 'Title', defaultValue: 'Init' }],
    }

    render(<DynamicForm schema={schema} onSubmit={vi.fn()} />)
    const input = screen.getByLabelText(/title/i) as HTMLInputElement
    expect(input.value).toBe('Init')

    await user.clear(input)
    await user.type(input, 'Changed')
    expect(input.value).toBe('Changed')

    await user.click(screen.getByRole('button', { name: /reset/i }))
    expect(input.value).toBe('Init')
  })

  it('supports multi-step wizard forms with step validation', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const schema: FormSchema = {
      steps: [
        {
          id: 'step-1',
          title: 'Account',
          fields: [
            {
              name: 'username',
              type: 'text',
              label: 'Username',
              validation: { required: 'Username required' },
            },
          ],
        },
        {
          id: 'step-2',
          title: 'Preferences',
          fields: [
            {
              name: 'plan',
              type: 'radio',
              label: 'Plan',
              options: [
                { label: 'Free', value: 'free' },
                { label: 'Pro', value: 'pro' },
              ],
            },
          ],
        },
      ],
    }

    render(<DynamicForm schema={schema} onSubmit={onSubmit} />)
    expect(screen.getByText('Step 1 of 2')).toBeInTheDocument()

    // Try advancing without filling required field
    await user.click(screen.getByRole('button', { name: /next/i }))
    expect(await screen.findByText('Username required')).toBeInTheDocument()

    await user.type(screen.getByLabelText(/username/i), 'orbituser')
    await user.click(screen.getByRole('button', { name: /next/i }))
    expect(await screen.findByText('Step 2 of 2')).toBeInTheDocument()

    await user.click(screen.getByLabelText('Pro'))
    await user.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ username: 'orbituser', plan: 'pro' })
    })
  })

  it('displays serverErrors', () => {
    const schema: FormSchema = {
      fields: [{ name: 'email', type: 'email', label: 'Email' }],
    }
    render(
      <DynamicForm
        schema={schema}
        serverErrors={{ email: 'Email already taken' }}
        onSubmit={vi.fn()}
      />,
    )
    expect(screen.getByText('Email already taken')).toBeInTheDocument()
  })
})
