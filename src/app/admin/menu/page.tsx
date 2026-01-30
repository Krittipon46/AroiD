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
import { restaurants } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';

// Flatten all menu items from all restaurants
const allMenuItems = restaurants.flatMap((restaurant) =>
  restaurant.menu.map((menuItem) => ({
    ...menuItem,
    restaurantName: restaurant.name,
    restaurantId: restaurant.id,
  }))
);

export default function ManageMenuPage() {
  const { toast } = useToast();

  const handleAction = (action: string, itemName: string) => {
    toast({
      title: 'ดำเนินการสำเร็จ',
      description: `ดำเนินการ '${action}' กับรายการอาหาร "${itemName}" เรียบร้อยแล้ว`,
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold">จัดการเมนูทั้งหมด</h1>
          <p className="text-muted-foreground">
            เพิ่ม, แก้ไข, หรือลบรายการอาหารจากทุกร้าน
          </p>
        </div>
        <Button onClick={() => handleAction('เพิ่มรายการใหม่', '')}>
          <PlusCircle className="mr-2 h-4 w-4" />
          เพิ่มรายการอาหาร
        </Button>
      </div>

      <div className="mt-6 rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">รูปภาพ</span>
              </TableHead>
              <TableHead>ชื่อรายการ</TableHead>
              <TableHead>ร้านอาหาร</TableHead>
              <TableHead>ราคา</TableHead>
              <TableHead>
                <span className="sr-only">การดำเนินการ</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allMenuItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="hidden sm:table-cell">
                  <Image
                    alt={item.name}
                    className="aspect-square rounded-md object-cover"
                    height="64"
                    src={item.imageUrl}
                    width="64"
                    data-ai-hint={item.imageHint}
                  />
                </TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.restaurantName}</TableCell>
                <TableCell>{formatCurrency(item.price)}</TableCell>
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
                        onClick={() => handleAction('แก้ไข', item.name)}
                      >
                        แก้ไข
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleAction('ลบ', item.name)}
                      >
                        ลบ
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
