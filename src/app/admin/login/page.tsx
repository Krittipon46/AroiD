'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page is no longer used. Redirect to the admin dashboard.
export default function AdminLoginPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/admin');
  }, [router]);

  return null;
}
