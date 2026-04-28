"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import api from "@/app/lib/api";
import { API_ENDPOINTS } from "@/app/lib/config";
import { useAuth } from "@/app/lib/hooks/useAuth";
import LoadingSpinner from "@/app/components/common/LoadingSpinner";
import ErrorAlert from "@/app/components/common/ErrorAlert";

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, recent: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initFetch = async () => {
      try {
        const response = await api.get(API_ENDPOINTS.CONTACTS);
        const contacts = response.data.results || [];
        setStats({
          total: response.data.count || contacts.length,
          recent: contacts.slice(0, 5),
        });
      } catch (err) {
        setError(err.message || "Erro ao carregar contactos");
      } finally {
        setIsLoading(false);
      }
    };

    initFetch();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2 text-black dark:text-white">
          Dashboard
        </h1>
        <p className="text-black dark:text-gray-200">
          Bem-vindo de volta, {user?.name}!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white dark:text-white">
              Total de Contactos
            </h3>
            <span className="text-4xl">📞</span>
          </div>
          <p className="text-3xl font-bold text-blue-500">{stats.total}</p>
          <Link
            href="/contactos"
            className="text-blue-500 hover:text-blue-600 text-sm font-medium"
          >
            Ver todos →
          </Link>
        </div>

        <div className="bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white dark:text-white">
              Ações Rápidas
            </h3>
            <span className="text-4xl">⚡</span>
          </div>
          <div className="space-y-2">
            <Link
              href="/contactos/new"
              className="block px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm font-medium text-center transition"
            >
              + Novo Contacto
            </Link>
            <Link
              href="/contactos"
              className="block px-4 py-2 border border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950 rounded text-sm font-medium text-center transition"
            >
              Ver Contactos
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Contacts */}
      {isLoading ? (
        <LoadingSpinner />
      ) : stats.recent.length > 0 ? (
        <div className="bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-white dark:text-white">
            Contactos Recentes
          </h3>
          <div className="space-y-3">
            {stats.recent.map((contact) => (
              <Link
                key={contact.id}
                href={`/contactos/${contact.id}`}
                className="flex items-center justify-between p-3 border border-gray-400 dark:border-gray-600 rounded hover:bg-gray-400 dark:hover:bg-gray-600 transition"
              >
                <div>
                  <p className="font-medium text-white dark:text-white">
                    {contact.nome}
                  </p>
                  <p className="text-sm text-white dark:text-gray-100">
                    {contact.email}
                  </p>
                </div>
                <span className="text-white dark:text-gray-100">→</span>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg">
          <p className="text-white dark:text-white mb-4">
            Nenhum contacto ainda
          </p>
          <Link
            href="/contactos/new"
            className="inline-block px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium transition"
          >
            Criar Primeiro Contacto
          </Link>
        </div>
      )}
      {error && (
        <ErrorAlert message={error} onDismiss={() => setError(null)} fixed />
      )}
    </div>
  );
}
