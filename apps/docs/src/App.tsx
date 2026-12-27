import React, { useState } from 'react'
import { ChevronRightIcon, PlusIcon, SearchIcon } from '@orbit-ui/icons'
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Input,
  Textarea,
  Label,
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
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  Popover,
  PopoverTrigger,
  PopoverContent,
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
  Progress,
  Skeleton,
  Calendar,
  DatePicker,
  FileUpload,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@orbit-ui/react'
import { applyTheme } from '@orbit-ui/themes'

type DocPage = {
  id: string
  category:
    | 'Getting Started'
    | 'Inputs & Controls'
    | 'Data Display'
    | 'Overlays'
    | 'Navigation'
    | 'Ecosystem'
  title: string
  description: string
  code: string
  render: () => React.ReactNode
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative mt-4 rounded-lg border border-border bg-muted/60">
      <div className="flex items-center justify-between border-b border-border px-4 py-2 text-xs text-muted-foreground">
        <span>TSX</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
          className="rounded px-2 py-0.5 hover:bg-accent hover:text-foreground"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function App() {
  const [activeId, setActiveId] = useState('getting-started')
  const [search, setSearch] = useState('')
  const [dark, setDark] = useState(false)
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [files, setFiles] = useState<File[]>([])

  const toggleTheme = (checked: boolean) => {
    setDark(checked)
    applyTheme(checked ? 'dark' : 'light')
  }

  const PAGES: DocPage[] = [
    {
      id: 'getting-started',
      category: 'Getting Started',
      title: 'Getting Started',
      description:
        'Install ORBIT packages, import base theme styles, and start building accessible UIs.',
      code: `# 1. Install core React components & themes
npm install @orbit-ui/react @orbit-ui/themes

# 2. Import theme CSS at your app root (e.g. main.tsx)
import '@orbit-ui/themes/base.css'

# 3. Use components anywhere
import { Button, Card } from '@orbit-ui/react'

export function App() {
  return <Button variant="default">Hello ORBIT</Button>
}`,
      render: () => (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">1. Install</CardTitle>
                <CardDescription>Add `@orbit-ui/react` and `@orbit-ui/themes`</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">2. Theme</CardTitle>
                <CardDescription>Import `@orbit-ui/themes/base.css`</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">3. Build</CardTitle>
                <CardDescription>Use accessible, typed components</CardDescription>
              </CardHeader>
            </Card>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setActiveId('button')}>Explore Components</Button>
            <Button variant="outline" onClick={() => setActiveId('dynamic-forms')}>
              Dynamic Forms
            </Button>
          </div>
        </div>
      ),
    },
    {
      id: 'button',
      category: 'Inputs & Controls',
      title: 'Button',
      description:
        'Interactive button with 6 variants, 6 preset sizes, loading state, decorative icon slots, and accessible icon-only mode.',
      code: `import { Button } from '@orbit-ui/react'
import { ChevronRightIcon, PlusIcon, SearchIcon } from '@orbit-ui/icons'

// Variants
<Button variant="default">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

// Preset sizes: sm | default (md) | lg | xl | icon
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>

// Decorative icons on either side
<Button leftIcon={<PlusIcon />}>Create</Button>
<Button variant="outline" rightIcon={<ChevronRightIcon />}>Next</Button>

// Icon-only buttons need an accessible name
<Button iconOnly aria-label="Add item" leftIcon={<PlusIcon />} />
<Button iconOnly variant="outline" aria-label="Search" leftIcon={<SearchIcon />} />

// Loading and composition
<Button loading>Saving…</Button>
<Button asChild variant="ghost"><a href="/docs">Docs</a></Button>`,
      render: () => (
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Variants
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Preset sizes
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="xl">Extra Large</Button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              With icons
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button leftIcon={<PlusIcon />}>Create</Button>
              <Button variant="secondary" rightIcon={<ChevronRightIcon />}>
                Next
              </Button>
              <Button variant="outline" leftIcon={<SearchIcon />} rightIcon={<ChevronRightIcon />}>
                Search
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Icon only
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button iconOnly aria-label="Add item" leftIcon={<PlusIcon />} />
              <Button iconOnly variant="outline" aria-label="Search" leftIcon={<SearchIcon />} />
              <Button iconOnly variant="secondary" leftIcon={<PlusIcon />}>
                Add
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Loading & composition
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button loading>Saving…</Button>
              <Button iconOnly loading aria-label="Refresh" leftIcon={<SearchIcon />} />
              <Button asChild variant="ghost">
                <a href="#button">Docs</a>
              </Button>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'input',
      category: 'Inputs & Controls',
      title: 'Input & Textarea',
      description: 'Text inputs and textareas with error states, sizes, and accessible labels.',
      code: `import { Input, Textarea, Label } from '@orbit-ui/react'

<Label htmlFor="email">Email</Label>
<Input id="email" type="email" placeholder="you@orbit-ui.dev" />
<Textarea placeholder="Write your message…" />`,
      render: () => (
        <div className="max-w-sm space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="doc-email">Email</Label>
            <Input id="doc-email" type="email" placeholder="you@orbit-ui.dev" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="doc-err">Error State</Label>
            <Input id="doc-err" error defaultValue="invalid-email" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="doc-bio">Bio</Label>
            <Textarea id="doc-bio" placeholder="Tell us about yourself…" />
          </div>
        </div>
      ),
    },
    {
      id: 'selection',
      category: 'Inputs & Controls',
      title: 'Checkbox, Switch & RadioGroup',
      description: 'Accessible Radix-based selection controls with keyboard navigation.',
      code: `import { Checkbox, Switch, RadioGroup, RadioGroupItem, Label } from '@orbit-ui/react'

<Checkbox id="terms" />
<Switch id="notifications" />
<RadioGroup defaultValue="pro">
  <RadioGroupItem value="free" id="free" />
  <RadioGroupItem value="pro" id="pro" />
</RadioGroup>`,
      render: () => (
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <Checkbox id="doc-terms" />
            <Label htmlFor="doc-terms">Accept terms and conditions</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="doc-notif" />
            <Label htmlFor="doc-notif">Enable notifications</Label>
          </div>
          <RadioGroup defaultValue="pro" className="flex gap-4">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="free" id="r-free" />
              <Label htmlFor="r-free">Free</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="pro" id="r-pro" />
              <Label htmlFor="r-pro">Pro</Label>
            </div>
          </RadioGroup>
        </div>
      ),
    },
    {
      id: 'calendar',
      category: 'Inputs & Controls',
      title: 'Calendar & DatePicker',
      description: 'Interactive date selection with popover DatePicker and standalone Calendar.',
      code: `import { Calendar, DatePicker } from '@orbit-ui/react'

<DatePicker value={date} onChange={setDate} />
<Calendar selected={date} onSelect={setDate} />`,
      render: () => (
        <div className="flex flex-wrap items-start gap-6">
          <DatePicker value={date} onChange={setDate} />
          <div className="rounded-lg border border-border">
            <Calendar selected={date} onSelect={setDate} />
          </div>
        </div>
      ),
    },
    {
      id: 'file-upload',
      category: 'Inputs & Controls',
      title: 'FileUpload',
      description: 'Drag-and-drop file uploader with size validation and file list.',
      code: `import { FileUpload } from '@orbit-ui/react'

<FileUpload multiple maxSize={5 * 1024 * 1024} value={files} onChange={setFiles} />`,
      render: () => (
        <div className="max-w-md">
          <FileUpload multiple value={files} onChange={setFiles} />
        </div>
      ),
    },
    {
      id: 'badge-progress',
      category: 'Data Display',
      title: 'Badge, Progress & Skeleton',
      description: 'Status indicators, progress bars, and loading skeletons.',
      code: `import { Badge, Progress, Skeleton } from '@orbit-ui/react'

<Badge variant="success" dot>Stable</Badge>
<Progress value={72} label="Upload" showValue />
<Skeleton width={200} height={20} />`,
      render: () => (
        <div className="max-w-md space-y-5">
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success" dot>
              Stable
            </Badge>
            <Badge variant="warning">Beta</Badge>
            <Badge variant="destructive">Deprecated</Badge>
          </div>
          <Progress value={72} label="Build Progress" showValue />
          <div className="space-y-2">
            <Skeleton width={240} height={16} />
            <Skeleton width={180} height={16} />
          </div>
        </div>
      ),
    },
    {
      id: 'table',
      category: 'Data Display',
      title: 'Table & Card',
      description: 'Structured data tables and composable card surfaces.',
      code: `import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@orbit-ui/react'`,
      render: () => (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Package</TableHead>
              <TableHead>Version</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">@orbit-ui/react</TableCell>
              <TableCell>0.1.0</TableCell>
              <TableCell>
                <Badge variant="success">Stable</Badge>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">@orbit-ui/forms</TableCell>
              <TableCell>0.1.0</TableCell>
              <TableCell>
                <Badge variant="info">Ready</Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ),
    },
    {
      id: 'overlays',
      category: 'Overlays',
      title: 'Dialog, Drawer, Popover & Dropdown',
      description: 'Accessible modal dialogs, slide-over drawers, popovers, tooltips, and menus.',
      code: `import { Dialog, DialogTrigger, DialogContent, Button } from '@orbit-ui/react'`,
      render: () => (
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>ORBIT Dialog</DialogTitle>
                <DialogDescription>Accessible modal powered by Radix UI.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">Open Drawer</Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>ORBIT Drawer</DrawerTitle>
                <DrawerDescription>Slide-over panel from any side.</DrawerDescription>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="secondary">Popover</Button>
            </PopoverTrigger>
            <PopoverContent>Contextual popover content.</PopoverContent>
          </Popover>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost">Hover Tooltip</Button>
            </TooltipTrigger>
            <TooltipContent>Tooltip info</TooltipContent>
          </Tooltip>
        </div>
      ),
    },
    {
      id: 'navigation',
      category: 'Navigation',
      title: 'Tabs, Accordion, Breadcrumb & Pagination',
      description: 'Keyboard-navigable tabs, accordions, breadcrumbs, and pagination.',
      code: `import { Tabs, TabsList, TabsTrigger, TabsContent, Breadcrumb, Pagination } from '@orbit-ui/react'`,
      render: () => (
        <div className="space-y-6">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#home">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Components</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Tabs defaultValue="t1" className="max-w-md">
            <TabsList>
              <TabsTrigger value="t1">Overview</TabsTrigger>
              <TabsTrigger value="t2">API</TabsTrigger>
            </TabsList>
            <TabsContent value="t1">Overview tab content.</TabsContent>
            <TabsContent value="t2">API reference content.</TabsContent>
          </Tabs>

          <Accordion type="single" collapsible className="max-w-md">
            <AccordionItem value="q1">
              <AccordionTrigger>Is ORBIT accessible?</AccordionTrigger>
              <AccordionContent>Yes, all components are tested with axe-core.</AccordionContent>
            </AccordionItem>
          </Accordion>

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
                <PaginationLink href="#2">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#next" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      ),
    },
    {
      id: 'dynamic-forms',
      category: 'Ecosystem',
      title: 'Dynamic Forms & Form Builder',
      description:
        'Generate multi-step, conditional, validated forms from JSON or TypeScript schemas.',
      code: `import { DynamicForm } from '@orbit-ui/forms'
import { zodAdapter } from '@orbit-ui/validation/zod'

<DynamicForm
  schema={{
    fields: [
      { name: 'fullName', type: 'text', label: 'Full Name', validation: { required: true } },
      { name: 'email', type: 'email', label: 'Email', validation: { required: true, email: true } },
    ],
  }}
  onSubmit={(data) => console.log(data)}
/>`,
      render: () => (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Visual Form Builder</CardTitle>
            <CardDescription>
              Run <code>pnpm --filter @orbit-ui/form-builder dev</code> (port 5174) to design
              schemas visually and export React code.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Badge variant="info">Supports Zod · Yup · Valibot · Native</Badge>
          </CardFooter>
        </Card>
      ),
    },
  ]

  const filtered = PAGES.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()),
  )
  const categories = Array.from(new Set(filtered.map((p) => p.category)))
  const active = PAGES.find((p) => p.id === activeId) ?? PAGES[0]!

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground">
        {/* Top Navbar */}
        <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <img src="/orbit_logo.png" alt="ORBIT logo" className="h-7 w-auto" />
              <Badge variant="success">v0.1.0</Badge>
              <span className="hidden text-xs text-muted-foreground sm:inline">
                Build beautifully. Ship confidently.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search components…"
                className="h-8 w-44 sm:w-60"
              />
              <div className="flex items-center gap-2">
                <Label htmlFor="docs-theme" className="text-xs">
                  Dark
                </Label>
                <Switch id="docs-theme" checked={dark} onCheckedChange={toggleTheme} />
              </div>
            </div>
          </div>
        </header>

        {/* Main Layout */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-[240px_1fr]">
          {/* Sidebar */}
          <aside className="border-b border-border p-4 md:min-h-[calc(100vh-3.5rem)] md:border-b-0 md:border-r">
            <nav aria-label="Documentation navigation" className="space-y-5">
              {categories.map((cat) => (
                <div key={cat}>
                  <p className="mb-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {cat}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {filtered
                      .filter((p) => p.category === cat)
                      .map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setActiveId(p.id)}
                          className={`rounded-md px-2.5 py-1.5 text-left text-sm transition-colors ${
                            activeId === p.id
                              ? 'bg-primary/10 font-medium text-primary'
                              : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                          }`}
                        >
                          {p.title}
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <main className="p-6 sm:p-10">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-2">
                {active.category}
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight">{active.title}</h1>
              <p className="mt-2 text-muted-foreground">{active.description}</p>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>{active.render()}</CardContent>
              </Card>

              <CodeBlock code={active.code} />
            </div>
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}
