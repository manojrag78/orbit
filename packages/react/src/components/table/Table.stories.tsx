import type { Meta, StoryObj } from '@storybook/react'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Badge,
} from '@orbit-ui/react'

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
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
          <TableCell>@orbit-ui/react</TableCell>
          <TableCell>0.1.0</TableCell>
          <TableCell>
            <Badge variant="success">Stable</Badge>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>@orbit-ui/forms</TableCell>
          <TableCell>0.1.0</TableCell>
          <TableCell>
            <Badge variant="info">Beta</Badge>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}
