'use client';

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
import { formatCurrency } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

// Mock order data
const orders = [
  {
    id: 'ORD001',
    customer: 'สมชาย ใจดี',
    date: new Date(),
    status: 'กำลังเตรียม',
    total: 1137.15,
  },
  {
    id: 'ORD002',
    customer: 'สมศรี มีสุข',
    date: new Date(new Date().getTime() - 15 * 60000),
    status: 'กำลังจัดส่ง',
    total: 559.65,
  },
  {
    id: 'ORD003',
    customer: 'บดินทร์ เดชะ',
    date: new Date(new Date().getTime() - 45 * 60000),
    status: 'จัดส่งแล้ว',
    total: 1925.0,
  },
  {
    id: 'ORD004',
    customer: 'อลิสา วิลเลียมส์',
    date: new Date(new Date().getTime() - 2 * 60000),
    status: 'สั่งซื้อแล้ว',
    total: 787.5,
  },
  {
    id: 'ORD005',
    customer: 'Peter Parker',
    date: new Date(new Date().getTime() - 3 * 60 * 60000),
    status: 'ยกเลิก',
    total: 350.0,
  },
];

const getStatusVariant = (status: string) => {
  switch (status) {
    case 'จัดส่งแล้ว':
      return 'default';
    case 'กำลังเตรียม':
      return 'secondary';
    case 'กำลังจัดส่ง':
      return 'outline';
    case 'สั่งซื้อแล้ว':
      return 'destructive';
    case 'ยกเลิก':
      return 'destructive';
    default:
      return 'outline';
  }
};

export default function ManageOrdersPage() {
  const { toast } = useToast();

  const handleAction = (action: string, orderId: string) => {
    toast({
      title: 'ดำเนินการสำเร็จ',
      description: `ดำเนินการ '${action}' กับคำสั่งซื้อ "${orderId}" เรียบร้อยแล้ว`,
    });
  };

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">รายการสั่งซื้อทั้งหมด</h1>
      <p className="text-muted-foreground">ดูและจัดการคำสั่งซื้อทั้งหมดในระบบ</p>

      <div className="mt-6 rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>รหัสคำสั่งซื้อ</TableHead>
              <TableHead>ลูกค้า</TableHead>
              <TableHead>วันที่</TableHead>
              <TableHead>สถานะ</TableHead>
              <TableHead className="text-right">ยอดรวม</TableHead>
              <TableHead>
                <span className="sr-only">การดำเนินการ</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.date.toLocaleString('th-TH')}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(order.status)}>
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(order.total)}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">สลับเมนู</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>การดำเนินการ</DropdownMenuLabel>
                      <DropdownMenuItem
                        onClick={() => handleAction('ดูรายละเอียด', order.id)}
                      >
                        ดูรายละเอียด
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleAction('อัปเดตสถานะ', order.id)}
                      >
                        อัปเดตสถานะ
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() =>
                          handleAction('ยกเลิกคำสั่งซื้อ', order.id)
                        }
                      >
                        ยกเลิกคำสั่งซื้อ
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
