'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle2, CircleDashed, CookingPot, Bike, PartyPopper } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type Status = 'สั่งซื้อแล้ว' | 'กำลังเตรียมอาหาร' | 'กำลังจัดส่ง' | 'จัดส่งสำเร็จ';

const statuses: { name: Status; icon: React.ElementType }[] = [
  { name: 'สั่งซื้อแล้ว', icon: CheckCircle2 },
  { name: 'กำลังเตรียมอาหาร', icon: CookingPot },
  { name: 'กำลังจัดส่ง', icon: Bike },
  { name: 'จัดส่งสำเร็จ', icon: PartyPopper },
];

export default function OrderTrackingPage() {
  const params = useParams<{ orderId: string }>();
  const [currentStatus, setCurrentStatus] = useState<Status>('สั่งซื้อแล้ว');
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  useEffect(() => {
    const intervals = [5000, 7000, 10000]; // Delays between status changes
    let timeoutId: NodeJS.Timeout;

    const updateStatus = (index: number) => {
      if (index < statuses.length) {
        setCurrentStatus(statuses[index].name);
        setCurrentStatusIndex(index);
        if(index < statuses.length - 1) {
          timeoutId = setTimeout(() => updateStatus(index + 1), intervals[index]);
        }
      }
    };
    
    timeoutId = setTimeout(() => updateStatus(1), 2000); // Initial delay

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-headline text-3xl font-bold md:text-4xl">ติดตามคำสั่งซื้อของคุณ</h1>
      <p className="mt-2 text-muted-foreground">รหัสคำสั่งซื้อ: #{params.orderId}</p>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">สถานะคำสั่งซื้อ: {currentStatus}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative flex w-full items-center">
            <div className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 bg-muted"></div>
            <div
              className="absolute left-0 top-1/2 h-1 -translate-y-1/2 bg-primary transition-all duration-1000"
              style={{ width: `${(currentStatusIndex / (statuses.length - 1)) * 100}%` }}
            ></div>
            <div className="relative flex w-full justify-between">
              {statuses.map((status, index) => {
                const isCompleted = index <= currentStatusIndex;
                const isCurrent = index === currentStatusIndex;

                return (
                  <div key={status.name} className="z-10 flex flex-col items-center text-center">
                    <div
                      className={cn(
                        'flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors duration-300',
                        isCompleted ? 'border-primary bg-primary' : 'border-border bg-background',
                        isCurrent && 'animate-pulse'
                      )}
                    >
                      <status.icon className={cn('h-6 w-6', isCompleted ? 'text-primary-foreground' : 'text-muted-foreground')} />
                    </div>
                    <p className={cn('mt-2 text-sm font-medium', isCompleted ? 'text-primary' : 'text-muted-foreground')}>
                      {status.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
           {currentStatus === 'จัดส่งสำเร็จ' && (
             <div className="mt-8 rounded-lg border border-green-500 bg-green-50 p-4 text-center text-green-800">
                <PartyPopper className="mx-auto h-12 w-12 text-green-600" />
                <h3 className="mt-4 font-headline text-xl font-semibold">ขอให้เจริญอาหาร!</h3>
                <p>ขอบคุณที่สั่งอาหารกับ อร่อยดี</p>
             </div>
           )}
        </CardContent>
      </Card>
    </div>
  );
}
