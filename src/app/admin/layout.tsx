'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  Users,
  ShoppingBag,
  Menu as MenuIcon,
  Building,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

const navItems = [
  { href: '/admin/users', label: 'จัดการผู้ใช้', icon: Users },
  { href: '/admin/orders', label: 'รายการสั่งซื้อ', icon: ShoppingBag },
  { href: '/admin/menu', label: 'จัดการเมนู', icon: MenuIcon },
  { href: '/admin/restaurants', label: 'จัดการร้านอาหาร', icon: Building },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This effect runs only on the client
    const authStatus = sessionStorage.getItem('isAdminAuthenticated') === 'true';

    if (!authStatus && pathname !== '/admin/login') {
      router.replace('/admin/login');
    } else if (authStatus && pathname === '/admin/login') {
      router.replace('/admin');
    } else {
      setIsAuthenticated(authStatus);
    }
    setIsLoading(false);
  }, [pathname, router]);

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminAuthenticated');
    setIsAuthenticated(false);
    router.replace('/admin/login');
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>กำลังโหลด...</p>
      </div>
    );
  }

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (isAuthenticated) {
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
                    pathname.startsWith(item.href)
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link href="/" passHref>
                <Button variant="outline" size="sm">
                  <Home className="mr-2 h-4 w-4" />
                  กลับหน้าหลัก
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                ออกจากระบบ
              </Button>
            </div>
          </div>
        </header>
        <main className="flex-1">
          <div className="container p-4 sm:p-6 lg:p-8">{children}</div>
        </main>
      </div>
    );
  }

  // While redirecting, render a loader
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <p>กำลังเปลี่ยนเส้นทาง...</p>
    </div>
  );
}
