'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { CreditCard, Landmark, Truck, Wallet, CheckCircle2, Circle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/hooks/use-cart';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

const formSchema = z.object({
  name: z.string().min(2, 'ชื่อสั้นเกินไป'),
  address: z.string().min(10, 'กรุณาใส่ที่อยู่ที่ถูกต้อง'),
  phone: z.string().regex(/^\+?[0-9\s-]{10,}$/, 'กรุณาใส่หมายเลขโทรศัพท์ที่ถูกต้อง'),
  paymentMethod: z.enum(['card', 'bank', 'wallet'], {
    required_error: 'คุณต้องเลือกช่องทางการชำระเงิน',
  }),
});

export default function CheckoutPage() {
  const router = useRouter();
  const { clearCart } = useCart();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      address: '',
      phone: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsProcessing(true);
    console.log('Order placed:', values);
    
    // Simulate API call
    setTimeout(() => {
        const orderId = Math.random().toString(36).substr(2, 9);
        clearCart();
        toast({
            title: "สั่งซื้อสำเร็จ!",
            description: "อาหารอร่อยๆ ของคุณกำลังเดินทางไปส่ง",
            variant: "default",
            duration: 5000,
        });
        router.push(`/orders/${orderId}`);
    }, 2000);
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-headline text-3xl font-bold md:text-4xl">ชำระเงิน</h1>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                <Truck className="h-6 w-6 text-primary" /> รายละเอียดการจัดส่ง
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ชื่อ-นามสกุล</FormLabel>
                    <FormControl>
                      <Input placeholder="สมชาย ใจดี" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ที่อยู่จัดส่ง</FormLabel>
                    <FormControl>
                      <Input placeholder="123 ถ.สุขุมวิท, กรุงเทพฯ" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>เบอร์โทรศัพท์</FormLabel>
                    <FormControl>
                      <Input placeholder="081 234 5678" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                <CreditCard className="h-6 w-6 text-primary" /> ช่องทางการชำระเงิน
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <PaymentOption value="card" label="บัตรเครดิต/เดบิต" icon={CreditCard} />
                        <PaymentOption value="bank" label="โอนเงินผ่านธนาคาร" icon={Landmark} />
                        <PaymentOption value="wallet" label="อีวอลเล็ท" icon={Wallet} />
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Button type="submit" className="w-full text-lg" size="lg" disabled={isProcessing}>
             {isProcessing ? (
              <>
                <Circle className="mr-2 h-5 w-5 animate-spin" />
                กำลังดำเนินการ...
              </>
            ) : "สั่งซื้อ"}
          </Button>
        </form>
      </Form>
    </div>
  );
}

const PaymentOption = ({ value, label, icon: Icon }: { value: string, label: string, icon: React.ElementType }) => {
    const { watch } = useFormContext();
    const selected = watch('paymentMethod') === value;

    return (
        <FormItem>
            <FormControl>
                <RadioGroupItem value={value} className="sr-only" />
            </FormControl>
            <FormLabel className={cn("flex items-center gap-4 rounded-md border-2 p-4 font-normal cursor-pointer transition-colors",
                selected ? "border-primary bg-primary/10" : "border-border hover:bg-accent/50"
            )}>
                <Icon className="h-6 w-6 text-primary" />
                <span>{label}</span>
                {selected && <CheckCircle2 className="ml-auto h-5 w-5 text-primary" />}
            </FormLabel>
        </FormItem>
    )
}
