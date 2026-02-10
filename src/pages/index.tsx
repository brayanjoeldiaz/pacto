import Link from 'next/link';

export default function HomePage() {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-bold">Pacto</h1>
      <p className="text-slate-600">
        Bienvenido. Elige una opción para continuar.
      </p>
      <div className="flex gap-3">
        <Link
          href="/login"
          className="rounded bg-slate-900 px-4 py-2 text-white"
        >
          Iniciar sesión
        </Link>
        <Link
          href="/registro"
          className="rounded border border-slate-300 px-4 py-2"
        >
          Registrarme
        </Link>
      </div>
    </main>
  );
}
