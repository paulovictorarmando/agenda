'use client';

import Link from 'next/link';

export default function ContactCard({ contact, onDelete }) {
  return (
    <div className="bg-gray-300 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 rounded-lg p-4 space-y-3 hover:shadow-lg transition">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-lg text-white dark:text-white">{contact.nome}</h3>
          <p className="text-sm text-white dark:text-gray-100">{contact.email}</p>
        </div>
        <div className="text-2xl">📌</div>
      </div>

      <p className="text-sm flex items-center gap-2 text-white dark:text-gray-100">
        <span>📱</span>
        {contact.telefone}
      </p>

      <div className="flex gap-2 pt-2">
        <Link
          href={`/contactos/${contact.id}`}
          className="flex-1 px-3 py-1.5 text-sm text-center bg-blue-500 hover:bg-blue-600 text-white rounded transition"
        >
          Ver
        </Link>
        <button
          onClick={() => onDelete && onDelete(contact.id)}
          className="px-3 py-1.5 text-sm bg-red-500 hover:bg-red-600 text-white rounded transition"
        >
          Deletar
        </button>
      </div>
    </div>
  );
}
