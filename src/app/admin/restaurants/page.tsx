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
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { restaurants } from '@/lib/data';
import Image from 'next/image';
import { StarRating } from '@/components/star-rating';

export default function ManageRestaurantsPage() {
  const { toast } = useToast();

  const handleAction = (action: string, restaurantName: string) => {
    toast({
      title: 'ดำเนินการสำเร็จ',
      description: `ดำเนินการ '${action}' กับร้านอาหาร "${restaurantName}" เรียบร้อยแล้ว`,
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">จัดการร้านอาหาร</h1>
        <Button onClick={() => handleAction('เพิ่มร้านอาหารใหม่', '')}>
          <PlusCircle className="mr-2 h-4 w-4" />
          เพิ่มร้านอาหาร
        </Button>
      </div>
      <p className="text-muted-foreground">
        เพิ่ม, แก้ไข, หรือลบร้านอาหารในแพลตฟอร์ม
      </p>

      <div className="mt-6 rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">รูปภาพ</span>
              </TableHead>
              <TableHead>ชื่อร้านอาหาร</TableHead>
              <TableHead>ประเภทอาหาร</TableHead>
              <TableHead>เรตติ้ง</TableHead>
              <TableHead>
                <span className="sr-only">การดำเนินการ</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {restaurants.map((restaurant) => (
              <TableRow key={restaurant.id}>
                <TableCell className="hidden sm:table-cell">
                  <Image
                    alt={restaurant.name}
                    className="aspect-square rounded-md object-cover"
                    height="64"
                    src={restaurant.imageUrl}
                    width="64"
                    data-ai-hint={restaurant.imageHint}
                  />
                </TableCell>
                <TableCell className="font-medium">{restaurant.name}</TableCell>
                <TableCell>{restaurant.cuisine}</TableCell>
                <TableCell>
                  <StarRating rating={restaurant.rating} />
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">เมนูร้านอาหาร</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>การดำเนินการ</DropdownMenuLabel>
                      <DropdownMenuItem
                        onClick={() => handleAction('แก้ไข', restaurant.name)}
                      >
                        แก้ไข
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleAction('ลบ', restaurant.name)}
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
