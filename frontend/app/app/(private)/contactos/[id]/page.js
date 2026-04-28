"use client";

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/app/lib/api";
import { API_ENDPOINTS } from "@/app/lib/config";
import ContactForm from "@/app/components/contactos/ContactForm";
import LoadingSpinner from "@/app/components/common/LoadingSpinner";
import toast from "react-hot-toast";
import ErrorAlert from "@/app/components/common/ErrorAlert";

export default function ContactDetailPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const [contact, setContact] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await api.get(API_ENDPOINTS.CONTACT(id));
        setContact(response.data);
      } catch (err) {
        toast.error("Contacto não encontrado");
        router.push("/contactos");
      } finally {
        setIsLoading(false);
      }
    };

    fetchContact();
  }, [id, router]);

  const handleSubmit = async (formData) => {
    setIsSaving(true);
    try {
      const response = await api.patch(API_ENDPOINTS.CONTACT(id), formData);
      setContact(response.data);
      setIsEditing(false);
      toast.success("Contacto atualizado com sucesso!");
    } catch (err) {
      setError(err.message || "Falha ao atualizar contacto");
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Tem a certeza que deseja deletar este contacto?")) {
      return;
    }

    try {
      await api.delete(API_ENDPOINTS.CONTACT(id));
      toast.success("Contacto deletado com sucesso");
      router.push("/contactos");
    } catch (err) {
      toast.error("Falha ao deletar contacto");
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Carregando contacto..." />;
  }

  if (!contact) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link
        href="/contactos"
        className="text-blue-500 hover:text-blue-600 mb-6 inline-block"
      >
        ← Voltar
      </Link>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-black dark:text-white">
              {contact.nome}
            </h1>
            <p className="text-black dark:text-gray-200">{contact.email}</p>
          </div>
          {!isEditing && (
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium transition"
              >
                Editar
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded font-medium transition"
              >
                Deletar
              </button>
            </div>
          )}
        </div>

        {isEditing ? (
          <div className="border border-current border-opacity-10 rounded-lg p-6 space-y-4">
            <ContactForm
              initialData={contact}
              onSubmit={handleSubmit}
              isLoading={isSaving}
            />
            <button
              onClick={() => setIsEditing(false)}
              className="w-full px-4 py-2 border border-current border-opacity-20 rounded font-medium transition hover:bg-current hover:bg-opacity-5"
            >
              Cancelar
            </button>
          </div>
        ) : (
          <div className="bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg p-6 space-y-4">
            <div>
              <p className="text-sm text-white dark:text-gray-100 mb-1">
                Email
              </p>
              <p className="font-medium text-white dark:text-white">
                {contact.email}
              </p>
            </div>
            <div>
              <p className="text-sm text-white dark:text-gray-100 mb-1">
                Telefone
              </p>
              <p className="font-medium text-white dark:text-white">
                {contact.telefone}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
  {
    {
      error && (
        <ErrorAlert message={error} onDismiss={() => setError(null)} fixed />
      );
    }
  }
}
