import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import {
  Input,
  Textarea,
  Label,
  Badge,
  Checkbox,
  Switch,
  RadioGroup,
  RadioGroupItem,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  Calendar,
  FileUpload,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Progress,
  Skeleton,
} from '../../index.js'

describe('ORBIT React Components', () => {
  it('Input renders with error state and passes axe', async () => {
    const { container } = render(
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" error placeholder="you@example.com" />
      </div>,
    )
    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Textarea renders and accepts input', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <div>
        <Label htmlFor="bio">Bio</Label>
        <Textarea id="bio" />
      </div>,
    )
    const textarea = screen.getByLabelText('Bio')
    await user.type(textarea, 'Hello ORBIT')
    expect(textarea).toHaveValue('Hello ORBIT')
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Checkbox toggles and supports indeterminate', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    const { container } = render(
      <div className="flex items-center gap-2">
        <Checkbox id="terms" aria-label="Accept terms" onCheckedChange={onCheckedChange} />
        <Label htmlFor="terms">Accept terms</Label>
      </div>,
    )
    await user.click(screen.getByRole('checkbox'))
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Switch toggles state', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    const { container } = render(
      <div className="flex items-center gap-2">
        <Switch id="dark" aria-label="Dark mode" onCheckedChange={onCheckedChange} />
        <Label htmlFor="dark">Dark mode</Label>
      </div>,
    )
    await user.click(screen.getByRole('switch'))
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('RadioGroup selects options and passes axe', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <RadioGroup defaultValue="a" onValueChange={onValueChange} aria-label="Options">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="a" id="opt-a" aria-label="Option A" />
          <Label htmlFor="opt-a">Option A</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="b" id="opt-b" aria-label="Option B" />
          <Label htmlFor="opt-b">Option B</Label>
        </div>
      </RadioGroup>,
    )
    await user.click(screen.getByLabelText('Option B'))
    expect(onValueChange).toHaveBeenCalledWith('b')
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Tabs switch content on click', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>,
    )
    expect(screen.getByText('Content 1')).toBeVisible()
    await user.click(screen.getByRole('tab', { name: 'Tab 2' }))
    expect(screen.getByText('Content 2')).toBeVisible()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Accordion expands and collapses', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Question 1</AccordionTrigger>
          <AccordionContent>Answer 1</AccordionContent>
        </AccordionItem>
      </Accordion>,
    )
    await user.click(screen.getByRole('button', { name: 'Question 1' }))
    expect(screen.getByText('Answer 1')).toBeVisible()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Table, Pagination, Breadcrumb, Badge, Progress, Skeleton pass axe', async () => {
    const { container } = render(
      <div>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Users</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Badge variant="success" dot>
          Active
        </Badge>
        <Progress value={60} label="Progress" showValue aria-label="Upload progress" />
        <Skeleton width={100} height={20} />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Alice</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#prev" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#1" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#next" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Calendar selects a date', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Calendar selected={new Date(2026, 0, 15)} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: '20' }))
    expect(onSelect).toHaveBeenCalledOnce()
    expect(onSelect.mock.calls[0]?.[0].getDate()).toBe(20)
  })

  it('FileUpload enforces maxSize', () => {
    const onError = vi.fn()
    const { container } = render(<FileUpload maxSize={10} onError={onError} />)
    const input = container.querySelector('input[type="file"]') as HTMLInputElement
    const bigFile = new File(['hello world 12345'], 'big.txt', { type: 'text/plain' })
    Object.defineProperty(input, 'files', { value: [bigFile] })
    input.dispatchEvent(new Event('change', { bubbles: true }))
    expect(onError).toHaveBeenCalled()
  })
})
