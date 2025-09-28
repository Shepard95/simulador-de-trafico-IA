
import React, { useState } from 'react';

const API_BASE_URL = 'http://localhost:5001/api';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        onLogin(data.user, data.role);
      } else {
        setError(data.error || 'Error de autenticación');
      }
    } catch (err) {
      setError('Error de red o servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-black via-gray-900 to-blue-900">
      {/* Header */}
      <header className="w-full py-8 flex flex-col items-center bg-black bg-opacity-80 shadow-lg">
        <h1 className="text-3xl font-bold text-blue-400 tracking-wide mb-1">Sistema de Semáforos Inteligentes</h1>
        <span className="text-gray-300 text-sm">Acceso seguro al prototipo</span>
      </header>

      {/* Body */}
      <main className="flex-1 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm bg-gray-900 bg-opacity-95 rounded-xl shadow-2xl p-8 flex flex-col gap-6 border border-gray-800"
          autoComplete="off"
        >
          <h2 className="text-2xl font-semibold text-blue-300 text-center mb-2">Iniciar Sesión</h2>
          <div className="flex flex-col gap-2">
            <label className="text-gray-300 text-sm font-medium">Usuario</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="username"
              required
              minLength={3}
              maxLength={32}
              pattern="^[a-zA-Z0-9_]+$"
              className="rounded-md px-3 py-2 bg-gray-800 text-blue-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Ingresa tu usuario"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-gray-300 text-sm font-medium">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              minLength={6}
              maxLength={32}
              className="rounded-md px-3 py-2 bg-gray-800 text-blue-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Ingresa tu contraseña"
            />
          </div>
          {error && <div className="bg-red-600 text-white text-center rounded-md py-2 text-sm font-medium animate-pulse">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-md bg-blue-700 hover:bg-blue-800 text-white font-semibold text-lg shadow-md transition disabled:opacity-60"
          >
            {loading ? 'Ingresando...' : 'Entrar'}
          </button>
          <div className="text-xs text-gray-500 text-center mt-2">
            <span>Administrador: <b>admin</b> / <b>admin123</b></span><br />
            <span>Operador: <b>operator</b> / <b>operator123</b></span>
          </div>
        </form>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 text-center text-gray-500 text-xs bg-black bg-opacity-70 border-t border-gray-800">
        &copy; {new Date().getFullYear()} Semáforos Inteligentes. Todos los derechos reservados.
      </footer>
    </div>
  );
}
