"use client";

import { useState, useEffect } from "react";
import ContactCard from "./ContactCard";
import SearchInput from "../common/SearchInput";
import LoadingSpinner from "../common/LoadingSpinner";
import api from "@/app/lib/api";
import { API_ENDPOINTS } from "@/app/lib/config";
import toast from "react-hot-toast";
import ErrorAlert from "../common/ErrorAlert";

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);

  const fetchContacts = async (page = 1) => {
    setIsLoading(true);
    try {
      const response = await api.get(API_ENDPOINTS.CONTACTS, {
        params: { page },
      });
      setContacts(response.data.results || []);
      setNext(response.data.next);
      setPrevious(response.data.previous);

      const pageSize = 10; // From backend config
      const totalCount = response.data.count || 0;
      setTotalPages(Math.ceil(totalCount / pageSize));
      setCurrentPage(page);
    } catch (err) {
      setError(err.message || "Falha ao carregar contactos");
      toast.error("Falha ao carregar contactos");
    } finally {
      setIsLoading(false);
    }
  };

  const searchContacts = async (query) => {
    if (!query.trim()) {
      // If search is cleared, reload normal list
      setSearchQuery("");
      setCurrentPage(1);
      fetchContacts();
      return;
    }

    setIsSearching(true);
    setSearchQuery(query);
    try {
      const response = await api.get(API_ENDPOINTS.CONTACTS_SEARCH, {
        params: { q: query },
      });
      setContacts(response.data || []);
      setNext(null);
      setPrevious(null);
      setTotalPages(1);
      setCurrentPage(1);
    } catch (err) {
      setError(err.message || "Falha ao procurar contactos");
      toast.error("Falha ao procurar contactos");
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Tem a certeza que deseja deletar este contacto?")) {
      return;
    }

    try {
      await api.delete(API_ENDPOINTS.CONTACT(id));
      setContacts(contacts.filter((c) => c.id !== id));
      toast.success("Contacto deletado com sucesso");
    } catch (err) {
      setError(err.message || "Falha ao deletar contacto");
      toast.error("Falha ao deletar contacto");
    }
  };

  const handlePageChange = (newPage) => {
    fetchContacts(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearch = (query) => {
    searchContacts(query);
  };

  if (isLoading && contacts.length === 0 && !searchQuery) {
    return <LoadingSpinner message="Carregando contactos..." />;
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <SearchInput
        onSearch={handleSearch}
        placeholder="Procure contactos por nome, email ou telefone..."
      />

      {error && (
        <ErrorAlert message={error} onDismiss={() => setError(null)} fixed />
      )}

      {isSearching && <LoadingSpinner message="Procurando..." />}

      {!isSearching && contacts.length === 0 ? (
        <div className="text-center py-12 bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg">
          <p className="text-white dark:text-white mb-4">
            Nenhum contacto encontrado
          </p>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {contacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {/* Pagination (only show when not searching) */}
          {!searchQuery && totalPages > 1 && (
            <div className="flex justify-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={!previous}
                className="px-4 py-2 border border-current border-opacity-20 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-current hover:bg-opacity-5 transition"
              >
                ← Anterior
              </button>
              <span className="px-4 py-2">
                Página {currentPage} de {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={!next}
                className="px-4 py-2 border border-current border-opacity-20 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-current hover:bg-opacity-5 transition"
              >
                Próxima →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
