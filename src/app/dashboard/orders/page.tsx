import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

// Mock order data
const orders = [
  {
    id: 'ORD001',
    customer: 'John Doe',
    date: new Date(),
    status: 'Preparing',
    total: 32.49,
  },
  {
    id: 'ORD002',
    customer: 'Jane Smith',
    date: new Date(new Date().getTime() - 15 * 60000),
    status: 'Out for Delivery',
    total: 15.99,
  },
  {
    id: 'ORD003',
    customer: 'Bob Johnson',
    date: new Date(new Date().getTime() - 45 * 60000),
    status: 'Delivered',
    total: 55.0,
  },
  {
    id: 'ORD004',
    customer: 'Alice Williams',
    date: new Date(new Date().getTime() - 2 * 60000),
    status: 'Order Placed',
    total: 22.5,
  },
];

const getStatusVariant = (status: string) => {
    switch(status) {
        case 'Delivered': return 'default';
        case 'Preparing': return 'secondary';
        case 'Out for Delivery': return 'outline';
        default: return 'destructive';
    }
}


export default function OrderManagementPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Order Management</h1>
      <p className="text-muted-foreground">View and manage incoming orders.</p>

      <div className="mt-6 rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>
                  {order.date.toLocaleTimeString()}
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  ${order.total.toFixed(2)}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Update Status</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Cancel Order
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
