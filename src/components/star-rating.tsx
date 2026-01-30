import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
}

export function StarRating({ rating, totalStars = 5, className }: StarRatingProps) {
  const filledStars = Math.round(rating);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[...Array(totalStars)].map((_, index) => (
        <Star
          key={index}
          className={cn(
            'h-4 w-4',
            index < filledStars
              ? 'text-yellow-400 fill-yellow-400'
              : 'text-gray-300'
          )}
        />
      ))}
      <span className='text-xs text-muted-foreground ml-1'>({rating.toFixed(1)})</span>
    </div>
  );
}
