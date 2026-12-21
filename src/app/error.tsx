'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Replace this console fallback with the Sentry adapter when observability is wired.
    console.error('Application boundary caught an error:', error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">
        Algo salió mal
      </p>
      <h1 className="font-display mt-4 text-5xl">Un pequeño tropiezo.</h1>
      <p className="text-muted mt-4 max-w-md leading-7">
        No pudimos completar esta acción. Puedes intentarlo de nuevo.
      </p>
      <button
        className="bg-primary mt-8 rounded-full px-6 py-3 font-semibold text-white"
        onClick={() => reset()}
      >
        Intentar de nuevo
      </button>
    </main>
  );
}
