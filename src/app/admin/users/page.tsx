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
import { useToast } from '@/hooks/use-toast';

const mockUsers = [
  { id: 'usr_1', name: 'สมชาย ใจดี', email: 'somchai@example.com', role: 'customer', signedUp: new Date('2023-01-15') },
  { id: 'usr_2', name: 'สมศรี มีสุข', email: 'somsri@example.com', role: 'customer', signedUp: new Date('2023-02-20') },
  { id: 'usr_3', name: 'บดินทร์ เดชะ', email: 'bodin@example.com', role: 'owner', signedUp: new Date('2023-03-10') },
  { id: 'usr_4', name: 'อลิสา วิลเลียมส์', email: 'alisa@example.com', role: 'admin', signedUp: new Date('2023-04-01') },
];

export default function ManageUsersPage() {
  const { toast } = useToast();

  const handleAction = (action: string, userName: string) => {
    toast({
      title: 'ดำเนินการสำเร็จ',
      description: `ดำเนินการ '${action}' กับผู้ใช้ "${userName}" เรียบร้อยแล้ว`,
    });
  };

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">จัดการผู้ใช้</h1>
      <p className="text-muted-foreground">ดูและจัดการบัญชีผู้ใช้ทั้งหมด</p>

      <div className="mt-6 rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ชื่อ</TableHead>
              <TableHead>อีเมล</TableHead>
              <TableHead>บทบาท</TableHead>
              <TableHead>วันที่สมัคร</TableHead>
              <TableHead>
                <span className="sr-only">การดำเนินการ</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Badge variant={user.role === 'admin' ? 'destructive' : user.role === 'owner' ? 'secondary' : 'outline'}>
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  {user.signedUp.toLocaleDateString('th-TH')}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">เมนูผู้ใช้</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>การดำเนินการ</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => handleAction('แก้ไขบทบาท', user.name)}>แก้ไขบทบาท</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleAction('ระงับบัญชี', user.name)}>ระงับบัญชี</DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleAction('ลบบัญชี', user.name)}
                      >
                        ลบบัญชี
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
