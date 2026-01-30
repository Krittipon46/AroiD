'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, Home, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuth, setIsAuth] = useState<boolean | null>(null);

  useEffect(() => {
    // We can't check localStorage on the server, so we do it in useEffect.
    const loggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';
    setIsAuth(loggedIn);
  }, [pathname]);

  useEffect(() => {
    // If auth check is complete and user is not authenticated, redirect to login.
    // Don't redirect if we are already on the login page.
    if (isAuth === false && pathname !== '/admin/login') {
      router.replace('/admin/login');
    }
  }, [isAuth, pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    setIsAuth(false);
    router.replace('/admin/login');
  };
  
  // Don't apply this layout to the login page itself
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // While checking auth, show a loader
  if (isAuth === null) {
      return (
          <div className="flex h-screen items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
      )
  }

  // If authenticated, show the admin layout
  if(isAuth) {
    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
                <div className="container flex h-16 items-center">
                    <Logo />
                    <nav className="ml-auto flex items-center space-x-2">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/">
                                <Home className="mr-2 h-4 w-4" />
                                กลับหน้าหลัก
                            </Link>
                        </Button>
                        <Button variant="ghost" size="sm" onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            ออกจากระบบ
                        </Button>
                    </nav>
                </div>
            </header>
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
                {children}
            </main>
        </div>
    );
  }

  // Fallback, should be covered by loader, but good for safety
  return null;
}
