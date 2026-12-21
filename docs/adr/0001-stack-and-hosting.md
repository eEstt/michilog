# ADR-0001: Stack y hosting

- Estado: Aceptada
- Fecha: 2026-12-21

## Contexto

MichiLog apunta a lanzamiento real y evolución SaaS, con costos iniciales contenidos y sin sobre-ingeniería.

## Decisión

Next.js App Router + TypeScript estricto, Tailwind CSS, PostgreSQL en Neon, despliegue app en Vercel y objetos privados en Cloudflare R2. pnpm 10 y Node.js 26 LTS fijado en `.nvmrc`. CI con GitHub Actions.

## Consecuencias

- La app se beneficia de despliegue integrado en Vercel.
- PostgreSQL mantiene portabilidad; Neon no debe filtrarse a la capa de dominio.
- R2 se encapsula tras una interfaz de storage.
- Fly.io/Railway quedan como alternativa futura, no como objetivo actual.
- Los números de versión exactos viven en `package.json`; `pnpm-lock.yaml` se genera y versiona tras la primera instalación.
