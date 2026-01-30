'use client';

import { useState } from 'react';
import { Lightbulb, Sparkles, Loader2, AlertTriangle, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getPromotionSuggestions } from './actions';
import type { PromotionSuggestion } from '@/lib/types';

export default function PromotionsPage() {
  const [suggestions, setSuggestions] = useState<PromotionSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestions([]);
    const result = await getPromotionSuggestions();
    if (result.error) {
      setError(result.error);
    } else if (result.suggestions) {
      setSuggestions(result.suggestions);
    }
    setIsLoading(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold">เครื่องมือสร้างโปรโมชั่นด้วย AI</h1>
          <p className="text-muted-foreground">
            รับแนวคิดที่ขับเคลื่อนด้วย AI สำหรับโปรโมชั่นที่ประสบความสำเร็จครั้งต่อไปของคุณ
          </p>
        </div>
        <Button onClick={handleGenerate} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          สร้างแนวคิด
        </Button>
      </div>

      <div className="mt-8">
        {isLoading && (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">AI ของเรากำลังระดมสมอง... กรุณารอสักครู่</p>
          </div>
        )}

        {error && (
            <Card className="border-destructive bg-destructive/10">
                <CardHeader className="flex-row items-center gap-4 space-y-0">
                    <AlertTriangle className="h-8 w-8 text-destructive" />
                    <div>
                        <CardTitle className="text-destructive">เกิดข้อผิดพลาด</CardTitle>
                        <CardDescription className="text-destructive/80">{error}</CardDescription>
                    </div>
                </CardHeader>
            </Card>
        )}

        {!isLoading && !error && suggestions.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/30 p-12 text-center">
            <Lightbulb className="h-16 w-16 text-muted-foreground/50" />
            <h2 className="mt-6 font-headline text-2xl font-semibold">พร้อมสำหรับแรงบันดาลใจหรือยัง?</h2>
            <p className="mt-2 text-muted-foreground">คลิกปุ่ม "สร้างแนวคิด" เพื่อเริ่มต้น</p>
          </div>
        )}

        {suggestions.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((suggestion, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                    <div className="flex items-start gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <PartyPopper className="h-6 w-6 text-primary" />
                        </span>
                        <div>
                            <CardTitle className="font-headline text-xl">{suggestion.title}</CardTitle>
                            <CardDescription>{suggestion.description}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-2 text-sm">
                  <p><span className="font-semibold">ร้านอาหาร:</span> {suggestion.details.restaurant}</p>
                  <p><span className="font-semibold">เมนู:</span> {suggestion.details.dish}</p>
                  <p><span className="font-semibold">โปรโมชั่น:</span> {suggestion.details.promotionType}</p>
                </CardContent>
                <CardFooter>
                    <Button variant="secondary" className="w-full">ใช้แนวคิดนี้</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
