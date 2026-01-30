'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// The root /admin page is no longer a dashboard.
// Redirect to the first available admin section.
export default function AdminRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/admin/users');
  }, [router]);

  return null;
}
