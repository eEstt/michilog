import { BrandMark } from '@/components/brand/brand-mark';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-20 sm:px-10">
      <div className="motion-enter max-w-2xl">
        <BrandMark />
        <p className="text-sage mt-12 text-sm font-semibold tracking-[0.18em] uppercase">
          Un diario para sus vidas extraordinarias
        </p>
        <h1 className="font-display mt-4 text-5xl leading-[1.05] tracking-tight sm:text-7xl">
          Cada michi tiene una historia. <span className="text-primary">Esta es la suya.</span>
        </h1>
        <p className="text-muted mt-7 max-w-xl text-lg leading-8">
          Un lugar privado para guardar sus momentos, cuidar su bienestar y construir recuerdos
          juntos. Estamos preparando algo especial.
        </p>
        <div className="bg-surface text-muted mt-10 inline-flex items-center gap-3 rounded-full border border-[var(--color-border)] px-5 py-3 text-sm shadow-[var(--shadow-soft)]">
          <span className="bg-sage size-2 rounded-full" />
          Fundamentos del producto en construcción
        </div>
      </div>
      <footer className="text-muted mt-24 text-xs tracking-wide">
        © {new Date().getFullYear()} MichiLog · Hecho con cariño y respeto por cada historia.
      </footer>
    </main>
  );
}
