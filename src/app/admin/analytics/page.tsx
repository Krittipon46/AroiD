'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';

const chartData = [
  { month: 'มกราคม', orders: 186, revenue: 80000 },
  { month: 'กุมภาพันธ์', orders: 305, revenue: 95000 },
  { month: 'มีนาคม', orders: 237, revenue: 120000 },
  { month: 'เมษายน', orders: 73, revenue: 190000 },
  { month: 'พฤษภาคม', orders: 209, revenue: 130000 },
  { month: 'มิถุนายน', orders: 214, revenue: 140000 },
];

const chartConfig = {
  revenue: {
    label: 'รายได้',
    color: 'hsl(var(--chart-1))',
  },
  orders: {
    label: 'คำสั่งซื้อ',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export default function AnalyticsPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">รายงานและการวิเคราะห์</h1>
      <p className="text-muted-foreground">ภาพรวมประสิทธิภาพของแพลตฟอร์ม</p>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>ภาพรวม 6 เดือนล่าสุด</CardTitle>
          <CardDescription>รายได้และจำนวนคำสั่งซื้อรายเดือน</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--chart-1))" />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-2))" />
              <ChartTooltip
                content={<ChartTooltipContent />}
              />
               <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} yAxisId="left" />
              <Bar dataKey="orders" fill="var(--color-orders)" radius={4} yAxisId="right" />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
