'use client';

import { useState } from 'react';
import { useAuth } from '@/app/lib/hooks/useAuth';
import toast from 'react-hot-toast';

export default function LoginForm() {
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!formData.username.trim()) {
      setErrors(prev => ({ ...prev, username: 'Utilizador é obrigatório' }));
      return;
    }

    if (!formData.password) {
      setErrors(prev => ({ ...prev, password: 'Senha é obrigatória' }));
      return;
    }

    try {
      await login(formData.username, formData.password);
      toast.success('Bem-vindo de volta!');
    } catch (err) {
      const errorData = err.response?.data;
      if (typeof errorData === 'object' && errorData.detail) {
        setErrors(prev => ({ ...prev, form: errorData.detail }));
        toast.error(errorData.detail);
      } else {
        setErrors(prev => ({ ...prev, form: 'Falha ao fazer login' }));
        toast.error('Falha ao fazer login');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.form && (
        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {errors.form}
        </div>
      )}

      <div>
        <label htmlFor="username" className="block text-sm font-medium mb-1">
          Utilizador
        </label>
        <input
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          disabled={isLoading}
          placeholder="Seu utilizador"
          className="w-full px-4 py-2 border border-current border-opacity-20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        />
        {errors.username && (
          <p className="text-red-600 text-sm mt-1">{errors.username}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium mb-1">
          Senha
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          disabled={isLoading}
          placeholder="Sua senha"
          className="w-full px-4 py-2 border border-current border-opacity-20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        />
        {errors.password && (
          <p className="text-red-600 text-sm mt-1">{errors.password}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition disabled:opacity-50"
      >
        {isLoading ? 'A entrar...' : 'Entrar'}
      </button>
    </form>
  );
}
