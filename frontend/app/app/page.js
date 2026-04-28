'use client';

import Link from 'next/link';
import { useAuth } from '@/app/lib/hooks/useAuth';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl font-bold">
              <span className="text-6xl sm:text-7xl">📅</span>
              <br />
              Agenda
            </h1>
            <p className="text-xl sm:text-2xl text-current text-opacity-70">
              Gerencie seus contactos de forma simples e elegante
            </p>
          </div>

          <p className="text-lg text-current text-opacity-60 max-w-lg mx-auto">
            Uma aplicação moderna e responsiva para organizar todos os seus contactos.
            Acesse de qualquer lugar, a qualquer hora.
          </p>

          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="/login"
                className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition inline-block"
              >
                Entrar
              </Link>
              <Link
                href="/register"
                className="px-8 py-3 border-2 border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950 font-medium rounded-lg transition inline-block"
              >
                Criar Conta
              </Link>
            </div>
          )}

          {isAuthenticated && (
            <Link
              href="/dashboard"
              className="inline-block px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition"
            >
              Ir para Dashboard →
            </Link>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-current bg-opacity-5 px-4 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Funcionalidades</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="text-4xl">📞</div>
              <h3 className="text-lg font-semibold">Contactos</h3>
              <p className="text-current text-opacity-60">
                Crie, edite e organize todos os seus contactos em um único lugar
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl">🔐</div>
              <h3 className="text-lg font-semibold">Seguro</h3>
              <p className="text-current text-opacity-60">
                Autenticação segura com tokens JWT para proteger seus dados
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl">🌙</div>
              <h3 className="text-lg font-semibold">Tema Escuro</h3>
              <p className="text-current text-opacity-60">
                Use em modo claro ou escuro conforme sua preferência
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-current border-opacity-10 px-4 py-8 text-center text-current text-opacity-60 text-sm">
        <p>Agenda © 2024 - Uma aplicação para gerenciar contactos</p>
      </footer>
    </div>
  );
}
