'use client';

import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { useState } from 'react';
import { Plus } from 'lucide-react';

import { getRestaurantById } from '@/lib/data';
import type { MenuItem as MenuItemType } from '@/lib/types';
import { StarRating } from '@/components/star-rating';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { useCart } from '@/hooks/use-cart';
import { Badge } from '@/components/ui/badge';

export default function RestaurantPage() {
  const params = useParams<{ id: string }>();
  const restaurant = getRestaurantById(params.id);
  const { addToCart } = useCart();

  if (!restaurant) {
    notFound();
  }

  const handleAddToCart = (menuItem: MenuItemType) => {
    addToCart(menuItem, 1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="relative mb-8 h-64 w-full overflow-hidden rounded-lg shadow-lg">
        <Image
          src={restaurant.imageUrl}
          alt={restaurant.name}
          fill
          className="object-cover"
          data-ai-hint={restaurant.imageHint}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-white">
          <h1 className="font-headline text-4xl font-bold drop-shadow-md md:text-5xl">
            {restaurant.name}
          </h1>
          <div className="mt-2 flex items-center gap-4">
            <StarRating rating={restaurant.rating} className="text-white" />
            <span className="text-lg">{restaurant.cuisine}</span>
          </div>
           {restaurant.promotions.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {restaurant.promotions.map((promo, index) => (
                      <Badge key={index} variant="destructive">
                        {promo}
                      </Badge>
                    ))}
                  </div>
                )}
        </div>
      </div>

      <h2 className="font-headline text-3xl font-bold">เมนู</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {restaurant.menu.map((item) => (
          <Card key={item.id} className="group flex flex-col overflow-hidden">
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={item.imageHint}
              />
            </div>
            <CardContent className="flex flex-1 flex-col p-4">
              <h3 className="font-headline text-xl font-semibold">{item.name}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">
                {item.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-primary">
                  {formatCurrency(item.price)}
                </span>
                <Button onClick={() => handleAddToCart(item)} size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  เพิ่มลงตะกร้า
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
