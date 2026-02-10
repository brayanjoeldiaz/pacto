import { FormEvent, useState } from 'react';
import { apiRequest } from '@/lib/api';

type LoginResponse = { access_token: string };

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!email.includes('@') || password.length < 6) {
      setError(
        'Valida tu email y usa una contraseña de al menos 6 caracteres.',
      );
      return;
    }

    try {
      const data = await apiRequest<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem('access_token', data.access_token);
      setSuccess('Login exitoso. JWT guardado en localStorage.');
    } catch {
      setError('No se pudo iniciar sesión. Revisa tus credenciales.');
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center p-6">
      <form
        onSubmit={onSubmit}
        className="w-full rounded-lg bg-white p-6 shadow"
      >
        <h1 className="mb-6 text-2xl font-semibold">Iniciar sesión</h1>
        <label className="mb-2 block text-sm">Email</label>
        <input
          className="mb-4 w-full rounded border p-2"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label className="mb-2 block text-sm">Contraseña</label>
        <input
          className="mb-4 w-full rounded border p-2"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        {success && <p className="mb-3 text-sm text-green-600">{success}</p>}
        <button
          className="w-full rounded bg-slate-900 py-2 text-white"
          type="submit"
        >
          Entrar
        </button>
      </form>
    </main>
  );
}
