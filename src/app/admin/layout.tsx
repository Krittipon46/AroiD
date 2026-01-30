'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Users,
  LayoutDashboard,
  ShoppingBag,
  Menu,
  Building,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/admin', label: 'ภาพรวม', icon: LayoutDashboard },
  { href: '/admin/users', label: 'จัดการผู้ใช้', icon: Users },
  { href: '/admin/orders', label: 'รายการสั่งซื้อ', icon: ShoppingBag },
  { href: '/admin/menu', label: 'จัดการเมนู', icon: Menu },
  { href: '/admin/restaurants', label: 'จัดการร้านอาหาร', icon: Building },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-background">
        <div className="container flex h-16 items-center">
          <nav className="mx-auto flex items-center space-x-4 md:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary',
                  (pathname === item.href ||
                    (item.href !== '/admin' && pathname.startsWith(item.href)))
                    ? 'text-primary'
                    : 'text-muted-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            ))}
          </nav>
          <Link href="/" passHref>
            <Button variant="outline" size="sm">
              <Home className="mr-2 h-4 w-4" />
              กลับหน้าหลัก
            </Button>
          </Link>
        </div>
      </header>
      <main className="flex-1">
        <div className="container p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
