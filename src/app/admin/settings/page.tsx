'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const settingsSchema = z.object({
  isMaintenanceMode: z.boolean().default(false),
  platformFee: z.coerce.number().min(0).max(50),
  announcement: z.string().optional(),
});

export default function SettingsPage() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof settingsSchema>>({
    resolver: zodResolver(settingsSchema),
    // Mock current settings
    defaultValues: {
      isMaintenanceMode: false,
      platformFee: 15,
      announcement: '',
    },
  });

  function onSubmit(values: z.infer<typeof settingsSchema>) {
    console.log('Saving settings:', values);
    toast({
      title: 'บันทึกการตั้งค่าแล้ว',
      description: 'การตั้งค่าระบบได้รับการอัปเดตเรียบร้อยแล้ว',
    });
  }

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">ตั้งค่าระบบ</h1>
      <p className="text-muted-foreground">จัดการการตั้งค่าทั่วทั้งแพลตฟอร์ม</p>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>การตั้งค่าทั่วไป</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="isMaintenanceMode"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">โหมดบำรุงรักษา</FormLabel>
                      <FormDescription>
                        เปิดใช้งานเพื่อปิดการใช้งานแอปชั่วคราวสำหรับผู้ใช้
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="platformFee"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ค่าธรรมเนียมแพลตฟอร์ม (%)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="15" {...field} />
                    </FormControl>
                    <FormDescription>
                      เปอร์เซ็นต์ค่าคอมมิชชั่นที่เรียกเก็บจากร้านอาหาร
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="announcement"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ประกาศทั่วทั้งเว็บไซต์</FormLabel>
                    <FormControl>
                      <Input placeholder="โปรโมชั่นพิเศษสุดสัปดาห์นี้!" {...field} />
                    </FormControl>
                    <FormDescription>
                      แสดงแบนเนอร์ประกาศที่ด้านบนของเว็บไซต์ (เว้นว่างไว้เพื่อซ่อน)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">บันทึกการเปลี่ยนแปลง</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
