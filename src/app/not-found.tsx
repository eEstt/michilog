import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Error 404</p>
      <h1 className="font-display mt-4 text-5xl">Esta página tomó otro camino.</h1>
      <p className="text-muted mt-4 max-w-md leading-7">
        No encontramos lo que buscas. Puede que el enlace haya cambiado o que la página ya no
        exista.
      </p>
      <Link
        className="bg-primary mt-8 rounded-full px-6 py-3 font-semibold text-white hover:opacity-90"
        href="/"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
