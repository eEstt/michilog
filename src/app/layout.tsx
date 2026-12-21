import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'MichiLog — Un diario para sus vidas extraordinarias',
    template: '%s | MichiLog',
  },
  description: 'Un espacio cálido y privado para guardar la vida de tus gatos.',
  applicationName: 'MichiLog',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO">
      <body>{children}</body>
    </html>
  );
}
