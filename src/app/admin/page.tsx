import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users, BarChart3, Settings } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <h1 className="font-headline text-3xl font-bold md:text-4xl">หน้าสำหรับผู้ดูแลระบบ</h1>
      <p className="text-muted-foreground">จัดการการตั้งค่าและข้อมูลเชิงลึกของแอปพลิเคชัน</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">จัดการผู้ใช้</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,254</div>
            <p className="text-xs text-muted-foreground">
              ผู้ใช้ที่ลงทะเบียนทั้งหมด
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">รายงานและการวิเคราะห์</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+5,230</div>
            <p className="text-xs text-muted-foreground">
              คำสั่งซื้อในเดือนนี้
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ตั้งค่าระบบ</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">ดูแลระบบ</div>
            <p className="text-xs text-muted-foreground">
              กำหนดค่าการทำงานของแอป
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
