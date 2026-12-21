'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="es-CO">
      <body
        style={{
          margin: 0,
          background: '#faf6f0',
          color: '#2a2320',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <main
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeContent: 'center',
            padding: 24,
            textAlign: 'center',
          }}
        >
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 44 }}>Volvemos enseguida.</h1>
          <p>Ha ocurrido un error inesperado.</p>
          <button onClick={() => reset()} style={{ justifySelf: 'center', padding: '12px 24px' }}>
            Reintentar
          </button>
        </main>
      </body>
    </html>
  );
}
