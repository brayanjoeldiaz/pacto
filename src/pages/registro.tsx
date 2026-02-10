/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { FormEvent, useState } from 'react';
import { apiRequest } from '@/lib/api';

export default function RegistroPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const [error, setError] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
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
      await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setSuccess('Registro exitoso. Ahora puedes iniciar sesión.');
      setEmail('');
      setPassword('');
    } catch {
      setError('No se pudo registrar. Verifica si el correo ya existe.');
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center p-6">
      <form
        onSubmit={onSubmit}
        className="w-full rounded-lg bg-white p-6 shadow"
      >
        <h1 className="mb-6 text-2xl font-semibold">Crear cuenta</h1>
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
          Registrarme
        </button>
      </form>
    </main>
  );
}
