'use client';

import { useState, useEffect } from 'react';

export default function SearchInput({ onSearch, placeholder = 'Buscar...' }) {
  const [value, setValue] = useState('');
  const [timeoutId, setTimeoutId] = useState(null);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);

    // Clear previous timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    // Set new timeout for debounce (300ms)
    const id = setTimeout(() => {
      onSearch(newValue);
    }, 300);

    setTimeoutId(id);
  };

  const handleClear = () => {
    setValue('');
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    onSearch('');
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-current text-opacity-40">
        🔍
      </div>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full pl-10 pr-8 py-2 border border-current border-opacity-20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-current text-opacity-40 hover:text-current transition"
          title="Limpar"
        >
          ✕
        </button>
      )}
    </div>
  );
}
