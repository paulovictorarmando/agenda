'use client';

import Link from 'next/link';
import { useAuth } from '@/app/lib/hooks/useAuth';
import { useRouter } from 'next/navigation';
import ThemeToggle from './ThemeToggle';
import toast from 'react-hot-toast';

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    toast.success('Saído com sucesso');
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-current border-opacity-10 bg-current bg-opacity-5 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 hover:opacity-75 transition">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
            📅
          </div>
          <span className="font-bold text-lg hidden sm:inline">Agenda</span>
        </Link>

        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              <div className="hidden sm:flex items-center space-x-3">
                <span className="text-sm">Olá, {user?.name}</span>
              </div>

              <nav className="md:flex gap-6 hidden">
                <Link href="/dashboard" className="text-sm hover:text-blue-500 transition">
                  Dashboard
                </Link>
                <Link href="/contactos" className="text-sm hover:text-blue-500 transition">
                  Contactos
                </Link>
                <Link href="/profile" className="text-sm hover:text-blue-500 transition">
                  Perfil
                </Link>
              </nav>

              <ThemeToggle />

              <button
                onClick={handleLogout}
                className="px-3 py-1.5 text-sm bg-red-500 hover:bg-red-600 text-white rounded transition"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <ThemeToggle />
              <Link href="/login" className="px-3 py-1.5 text-sm border border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950 rounded transition">
                Entrar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
