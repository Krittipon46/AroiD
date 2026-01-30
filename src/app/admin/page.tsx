import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users, BarChart3, Settings, Shield } from 'lucide-react';

const adminNavItems = [
  { href: '/admin/users', label: 'จัดการผู้ใช้', icon: Users, description: 'ดูและจัดการบัญชีผู้ใช้ทั้งหมด' },
  { href: '/admin/analytics', label: 'การวิเคราะห์', icon: BarChart3, description: 'ดูรายงานและข้อมูลเชิงลึกของแพลตฟอร์ม' },
  { href: '/admin/settings', label: 'ตั้งค่า', icon: Settings, description: 'จัดการการตั้งค่าทั่วทั้งแพลตฟอร์ม' },
];

export default function AdminPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 text-center">
      <h1 className="font-headline text-3xl font-bold md:text-4xl">แดชบอร์ดผู้ดูแลระบบ</h1>
      <p className="mt-2 text-muted-foreground">เลือกรายการเพื่อจัดการส่วนต่างๆ ของแอปพลิเคชัน</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {adminNavItems.map((item) => (
          <Link href={item.href} key={item.href}>
            <Card className="h-full text-left transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="text-lg font-semibold">{item.label}</CardTitle>
                        <CardDescription className="pt-1">{item.description}</CardDescription>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ml-4">
                     <item.icon className="h-5 w-5 text-primary" />
                    </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
