'use client';

import Link from 'next/link';
import { ShoppingBasket, User, LayoutDashboard } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { useCart } from '@/hooks/use-cart';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();
  const pathname = usePathname();

  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <nav className="ml-auto flex items-center space-x-2">
           <Link href="/dashboard" passHref>
            <Button variant={isDashboard ? "secondary" : "ghost"} size="sm">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Restaurant Dashboard
            </Button>
          </Link>
          <Button variant="ghost" size="icon" aria-label="User profile">
            <User />
          </Button>
          <Link href="/cart" passHref>
            <Button
              variant={pathname === '/cart' ? 'secondary' : 'ghost'}
              size="icon"
              aria-label="Shopping cart"
              className="relative"
            >
              <ShoppingBasket />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
