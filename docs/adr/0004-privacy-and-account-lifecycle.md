# ADR-0004: Privacidad, exportación y eliminación

- Estado: Aceptada
- Fecha: 2026-12-21

## Decisión

Los datos del Household son privados por defecto. Cada operación valida membresía y rol a nivel de objeto. Nunca se publican datos médicos. La arquitectura debe permitir exportación de datos del Household/cuenta y eliminación de cuenta.

## Ciclo de vida

- Definir política de retención y exportación antes de lanzar.
- El borrado de cuenta debe procesar datos propios y relaciones en cascada donde sea correcto.
- Los comentarios que deban conservar contexto pueden anonimizarse, con política explícita y transparente.
- Las fotos en R2 requieren borrado de objetos además del borrado de filas relacionales.
- Logs y analítica no deben contener datos sensibles.

## Consecuencias

El esquema de Fase 1 deberá modelar relaciones y propiedad para facilitar exportación y borrado. No se considera completo un borrado que elimine solo el usuario y deje archivos privados huérfanos.
