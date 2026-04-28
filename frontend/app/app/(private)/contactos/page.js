'use client';

import Link from 'next/link';
import ContactList from '@/app/components/contactos/ContactList';

export default function ContactosPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Contactos</h1>
          <p className="text-current text-opacity-60">Gerencie todos os seus contactos</p>
        </div>
        <Link
          href="/contactos/new"
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition"
        >
          + Novo Contacto
        </Link>
      </div>

      <ContactList />
    </div>
  );
}
