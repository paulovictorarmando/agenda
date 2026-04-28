'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/app/lib/hooks/useAuth';
import RegisterForm from '@/app/components/auth/RegisterForm';

export default function RegisterPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Registar-se</h1>
          <p className="text-current text-opacity-60">Crie sua conta para começar</p>
        </div>

        <div className="border border-current border-opacity-20 rounded-lg p-6 space-y-6">
          <RegisterForm />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-current border-opacity-10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-current bg-opacity-0">Já tem conta?</span>
            </div>
          </div>

          <Link href="/login" className="block text-center text-blue-500 hover:text-blue-600 font-medium transition">
            Entrar na sua conta
          </Link>
        </div>
      </div>
    </div>
  );
}
