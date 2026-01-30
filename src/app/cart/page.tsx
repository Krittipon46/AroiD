'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';

import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, getItemCount } = useCart();
  const subtotal = getCartTotal();
  const deliveryFee = subtotal > 0 ? 5.00 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center gap-4">
        <ShoppingCart className="h-8 w-8 text-primary" />
        <h1 className="font-headline text-3xl font-bold md:text-4xl">ตะกร้าของคุณ</h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/30 p-12 text-center">
          <ShoppingCart className="h-16 w-16 text-muted-foreground/50" />
          <h2 className="mt-6 font-headline text-2xl font-semibold">ตะกร้าของคุณว่างเปล่า</h2>
          <p className="mt-2 text-muted-foreground">ดูเหมือนว่าคุณยังไม่ได้เพิ่มอะไรลงในตะกร้า</p>
          <Button asChild className="mt-6">
            <Link href="/">เริ่มสั่งอาหาร</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ul className="space-y-4">
              {cartItems.map(item => (
                <li key={item.menuItem.id} className="flex items-start gap-4 rounded-lg border p-4 shadow-sm">
                  <Image
                    src={item.menuItem.imageUrl}
                    alt={item.menuItem.name}
                    width={80}
                    height={80}
                    className="rounded-md object-cover"
                     data-ai-hint={item.menuItem.imageHint}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.menuItem.name}</h3>
                    <p className="text-sm text-muted-foreground">{formatCurrency(item.menuItem.price)}</p>
                    <div className="mt-2 flex items-center">
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}>
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        className="h-8 w-14 border-x-0 text-center"
                        value={item.quantity}
                        readOnly
                      />
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(item.menuItem.price * item.quantity)}</p>
                    <Button variant="ghost" size="icon" className="mt-2 h-8 w-8 text-destructive hover:text-destructive" onClick={() => removeFromCart(item.menuItem.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">สรุปรายการสั่งซื้อ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>ยอดรวม ({getItemCount()} รายการ)</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>ค่าจัดส่ง</span>
                  <span>{formatCurrency(deliveryFee)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>ยอดรวมทั้งสิ้น</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href="/checkout">
                    ดำเนินการชำระเงิน <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
