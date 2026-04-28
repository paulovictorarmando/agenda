"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/app/lib/api";
import { API_ENDPOINTS } from "@/app/lib/config";
import ContactForm from "@/app/components/contactos/ContactForm";
import toast from "react-hot-toast";
import ErrorAlert from "@/app/components/common/ErrorAlert";

export default function NewContactPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    try {
      const response = await api.post(API_ENDPOINTS.CONTACTS, formData);
      toast.success("Contacto criado com sucesso!");
      router.push(`/contactos/${response.data.id}`);
    } catch (err) {
      setError(err.message || "Erro na requisição");
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link
        href="/contactos"
        className="text-blue-500 hover:text-blue-600 mb-6 inline-block"
      >
        ← Voltar
      </Link>

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Novo Contacto</h1>
          <p className="text-current text-opacity-60">
            Adicione um novo contacto à sua agenda
          </p>
        </div>

        <div className="border border-current border-opacity-10 rounded-lg p-6">
          <ContactForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
      </div>
      {error && (
        <ErrorAlert message={error} onDismiss={() => setError(null)} fixed />
      )}
    </div>
  );
}
