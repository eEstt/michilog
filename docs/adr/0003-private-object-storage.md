# ADR-0003: Almacenamiento privado de fotos

- Estado: Aceptada, implementación posterior
- Fecha: 2026-12-21

## Decisión

Cloudflare R2 como almacenamiento de objetos privado, con URLs firmadas de lectura/escritura y expiración de 1 hora para lectura. La app accede a R2 mediante un storage adapter.

## Controles

Validar MIME real, tamaño y contenido; no confiar en extensión. Generar nombres de objeto no predecibles. No exponer credenciales en cliente. Persistir metadatos y claves de objeto, no URLs firmadas permanentes.

## Consecuencias

La carga y entrega de imágenes se implementan en fase de fotos. Las políticas CORS, límites, compresión y limpieza de objetos huérfanos se documentarán antes de producción.
