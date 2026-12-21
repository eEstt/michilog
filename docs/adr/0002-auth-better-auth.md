# ADR-0002: Autenticación con Better Auth

- Estado: Aceptada, pendiente de implementación en Fase 1
- Fecha: 2026-12-21

## Contexto

Se requiere email/contraseña, OAuth Google, recuperación de contraseña, sesiones seguras y control de acceso por Household.

## Decisión

Adoptar Better Auth y fijar versión exacta `1.7.16` en `package.json`. No sustituir por Auth.js sin presentar antes un bloqueo crítico reproducible y una alternativa concreta.

El requisito de hashing es Argon2id. Antes de habilitar registro en Fase 1 se verificará la integración soportada de hash/verify con Better Auth y el runtime de despliegue. No se aceptará silenciosamente el algoritmo por defecto si no cumple Argon2id.

## Consecuencias

- Secretos y claves OAuth solo en variables de entorno del servidor.
- Cookies httpOnly, secure en producción, sameSite apropiado y rotación/revocación de sesiones.
- Los checks de autorización deben ejecutarse en casos de uso/repositorios, no solo en Proxy.
- La compatibilidad real de credenciales, OAuth y reset se probará antes de cerrar Fase 1.
