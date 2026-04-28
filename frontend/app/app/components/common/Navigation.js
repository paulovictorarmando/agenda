'use client';

import Link from 'next/link';
import { useAuth } from '@/app/lib/hooks/useAuth';

export default function Navigation() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="border-r border-current border-opacity-10 w-56 p-4 space-y-2">
      <Link href="/dashboard" className="block px-4 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition">
        📊 Dashboard
      </Link>
      <Link href="/contactos" className="block px-4 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition">
        📞 Contactos
      </Link>
      <Link href="/profile" className="block px-4 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition">
        👤 Perfil
      </Link>
    </nav>
  );
}
