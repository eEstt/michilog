# MichiLog

Diario visual y compartido para la vida de los gatos. MichiLog reúne perfiles, recuerdos, fotografías, salud y rutinas en un espacio privado para hogares.

## Stack

- Next.js 16.5.2 + React 19.2.3 + TypeScript 5.9.3
- Tailwind CSS 4.1.18
- Better Auth 1.7.16 (integración prevista en Fase 1)
- Neon PostgreSQL, Cloudflare R2 y Vercel (servicios objetivo)
- Vitest, ESLint, Prettier, Husky, Commitlint y GitHub Actions

## Requisitos

- Node.js `26.15.1` (ver `.nvmrc`)
- pnpm `10.26.1`

## Inicio local

```bash
corepack enable
corepack prepare pnpm@10.26.1 --activate
pnpm install
cp .env.example .env.local
pnpm dev
```

Abre http://localhost:3000.

## Verificación

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test
pnpm build
```

## Convenciones

- Código, identificadores, nombres de archivo y commits en inglés.
- Interfaz inicial en español Colombia (`es-CO`).
- Commits con Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`, `test:`, etc.
- No subir secretos ni archivos `.env`.
- Cada feature nueva debe incluir validación, autorización, estados de carga/error/vacío y pruebas proporcionadas al riesgo.

## Variables de entorno

Consulta `.env.example`. En Fase 0 los servicios externos no están conectados; las variables se preparan para las fases correspondientes.

## Arquitectura y decisiones

- [Arquitectura](docs/ARCHITECTURE.md)
- [Decisiones](docs/DECISIONS.md)
- [Sistema de diseño](docs/design-system.md)
- [ADRs](docs/adr/)

## Fases

El proyecto se construye incrementalmente. Fase 0 establece fundamentos. Fase 1 solo comienza tras confirmación explícita de que la instalación y verificaciones locales pasan.
