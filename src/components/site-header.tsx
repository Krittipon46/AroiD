'use client';

import Link from 'next/link';
import { ShoppingBasket, User, LayoutDashboard, Home, Shield } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { useCart } from '@/hooks/use-cart';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();
  const pathname = usePathname();

  const isHome = pathname === '/';
  const isDashboard = pathname.startsWith('/dashboard');
  const isAdmin = pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <nav className="ml-auto flex items-center space-x-2">
           <Link href="/" passHref>
            <Button variant={isHome ? "secondary" : "ghost"} size="sm">
              <Home className="mr-2 h-4 w-4" />
              หน้าแรก
            </Button>
          </Link>
           <Link href="/dashboard" passHref>
            <Button variant={isDashboard ? "secondary" : "ghost"} size="sm">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              แดชบอร์ดร้านอาหาร
            </Button>
          </Link>
          <Link href="/admin" passHref>
            <Button variant={isAdmin ? "secondary" : "ghost"} size="sm">
              <Shield className="mr-2 h-4 w-4" />
              แอดมิน
            </Button>
          </Link>
          <Button variant="ghost" size="icon" aria-label="โปรไฟล์ผู้ใช้">
            <User />
          </Button>
          <Link href="/cart" passHref>
            <Button
              variant={pathname === '/cart' ? 'secondary' : 'ghost'}
              size="icon"
              aria-label="ตะกร้าสินค้า"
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
