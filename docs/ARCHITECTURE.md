# Arquitectura

## Principios

- Feature-first: organizar por dominio/feature, no por tipo técnico global.
- Separar presentación, aplicación/dominio e infraestructura.
- Las reglas de negocio viven en casos de uso/servicios; los componentes presentan estado.
- Toda lectura/escritura de datos se encapsula en repositorios o servicios de infraestructura.
- Validación compartida con Zod en cliente/servidor.
- Autorización cerca del acceso a datos; nunca confiar en middleware/proxy como frontera de seguridad.
- Secretos solo en servidor y gestor de secretos en producción.

## Topología objetivo

```mermaid
flowchart TD
  Browser[Browser / PWA] --> Next[Next.js App Router]
  Next --> Features[Features / Use cases]
  Features --> Auth[Better Auth]
  Features --> Repos[Repositories]
  Repos --> Neon[(Neon PostgreSQL)]
  Features --> Storage[Storage adapter]
  Storage --> R2[(Cloudflare R2)]
  Next --> Email[Resend]
  Next --> Observe[Sentry]
  Next --> Analytics[Analytics adapter]
```

## Estructura objetivo

```text
src/
  app/                 # rutas, layouts y boundaries
  components/          # componentes compartidos de presentación
  features/
    households/
    cats/
    health/
    journal/
    photos/
  lib/
    auth/              # integración Better Auth
    db/                # cliente y repositorios
    storage/           # adapter R2
    analytics/         # interfaz y provider
    i18n/
    format/
  messages/            # catálogos por locale
docs/
  adr/
```

La Fase 0 instala la base y los límites; los módulos de dominio se incorporan incrementalmente desde Fase 1.
