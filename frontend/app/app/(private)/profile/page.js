"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/lib/hooks/useAuth";
import EditProfileForm from "@/app/components/auth/EditProfileForm";
import toast from "react-hot-toast";
import ErrorAlert from "@/app/components/common/ErrorAlert";

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout, updateProfile, isLoading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  const handleLogout = async () => {
    await logout();
    toast.success("Saído com sucesso");
    router.push("/");
  };

  const handleUpdateProfile = async (formData) => {
    setIsSaving(true);
    try {
      await updateProfile(formData);
      setIsEditing(false);
      toast.success("Perfil atualizado com sucesso!");
    } catch (err) {
      setError(err.message || "Falha ao atualizar perfil");
      toast.error("Falha ao atualizar perfil");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-black dark:text-white">
        Perfil
      </h1>

      <div className="space-y-6">
        {/* Profile Info */}
        {isEditing ? (
          <div className="bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-semibold mb-4 text-white dark:text-white">
              Editar Perfil
            </h2>
            <EditProfileForm
              initialData={user}
              onSubmit={handleUpdateProfile}
              isLoading={isSaving}
            />
            <button
              onClick={() => setIsEditing(false)}
              disabled={isSaving}
              className="w-full px-4 py-2 border border-gray-400 dark:border-gray-600 rounded font-medium transition hover:bg-gray-400 dark:hover:bg-gray-600 disabled:opacity-50 text-white dark:text-white"
            >
              Cancelar
            </button>
          </div>
        ) : (
          <div className="bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white dark:text-white">
                Informações Pessoais
              </h2>
              <button
                onClick={() => setIsEditing(true)}
                disabled={isLoading}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium transition disabled:opacity-50"
              >
                ✏️ Editar
              </button>
            </div>

            <div>
              <p className="text-sm text-white dark:text-gray-100 mb-1">Nome</p>
              <p className="font-medium text-lg text-white dark:text-white">
                {user?.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-white dark:text-gray-100 mb-1">
                Utilizador
              </p>
              <p className="font-medium text-lg text-white dark:text-white">
                {user?.username}
              </p>
            </div>

            <div>
              <p className="text-sm text-white dark:text-gray-100 mb-1">
                Email
              </p>
              <p className="font-medium text-lg text-white dark:text-white">
                {user?.email}
              </p>
            </div>
          </div>
        )}

        {/* Actions */}
        {!isEditing && (
          <div className="bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-semibold mb-4 text-white dark:text-white">
              Ações
            </h2>

            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition"
            >
              Sair da Conta
            </button>
          </div>
        )}
      </div>
      {error && (
        <ErrorAlert message={error} onDismiss={() => setError(null)} fixed />
      )}
    </div>
  );
}
