import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChefHat,
  Search,
  Tag,
  UtensilsCrossed,
} from 'lucide-react';

import { restaurants, promotions } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { StarRating } from '@/components/star-rating';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <HeroSection />
      <div className="container mx-auto px-4">
        <PromotionsSection />
        <RestaurantsSection />
      </div>
    </div>
  );
}

function HeroSection() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-food');
  return (
    <section className="relative h-[60vh] w-full">
      <Image
        src={heroImage?.imageUrl || 'https://picsum.photos/seed/hero-food/1800/1200'}
        alt="Delicious food spread"
        fill
        className="object-cover"
        data-ai-hint={heroImage?.imageHint || "food variety"}
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <h1 className="font-headline text-5xl font-bold leading-tight drop-shadow-lg md:text-7xl">
          Discover Deliciousness
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200 drop-shadow-sm md:text-xl">
          Order from your favorite local restaurants and get it delivered to
          your door.
        </p>
        <div className="mt-8 w-full max-w-lg px-4">
          <form className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for restaurants or cuisines..."
              className="h-14 w-full rounded-full bg-white/90 pl-12 pr-4 text-lg text-foreground shadow-lg backdrop-blur-sm focus:bg-white"
            />
            <Button
              type="submit"
              className="absolute right-2 top-1/2 h-11 -translate-y-1/2 rounded-full px-6"
            >
              Search
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function PromotionsSection() {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-3">
        <Tag className="text-primary" size={28} />
        <h2 className="font-headline text-3xl font-bold md:text-4xl">
          Today's Promotions
        </h2>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className="group relative overflow-hidden rounded-lg shadow-md transition-shadow hover:shadow-xl"
          >
            <Image
              src={promo.imageUrl}
              alt={promo.title}
              width={600}
              height={400}
              data-ai-hint={promo.imageHint}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 p-4 text-white">
              <h3 className="font-headline text-xl font-semibold">
                {promo.title}
              </h3>
              <p className="text-sm text-gray-200">{promo.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RestaurantsSection() {
  return (
    <section>
      <div className="flex items-center gap-3">
        <UtensilsCrossed className="text-primary" size={28} />
        <h2 className="font-headline text-3xl font-bold md:text-4xl">
          All Restaurants
        </h2>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
        {restaurants.map((restaurant) => (
          <Link
            key={restaurant.id}
            href={`/restaurants/${restaurant.id}`}
            className="group"
          >
            <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={restaurant.imageUrl}
                    alt={restaurant.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={restaurant.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="mb-2 truncate font-headline text-xl">
                  {restaurant.name}
                </CardTitle>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <ChefHat size={16} />
                    <span>{restaurant.cuisine}</span>
                  </div>
                  <StarRating rating={restaurant.rating} />
                </div>
                {restaurant.promotions.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {restaurant.promotions.map((promo, index) => (
                      <Badge key={index} variant="secondary">
                        {promo}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
