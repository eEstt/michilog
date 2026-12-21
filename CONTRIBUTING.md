# Contribuir a MichiLog

## Flujo

1. Crea una rama `feature/nombre`, `fix/nombre` o `chore/nombre`.
2. Realiza cambios pequeños y enfocados.
3. Ejecuta `pnpm typecheck`, `pnpm lint`, `pnpm test` y `pnpm build`.
4. Usa Conventional Commits.
5. Abre un Pull Request con contexto, pruebas y capturas cuando afecte UI.

## Calidad

- TypeScript estricto; evita `any`.
- Mantén lógica de dominio fuera de componentes.
- Valida datos en servidor, incluso si ya se validaron en cliente.
- Comprueba permisos por Household y rol cerca del acceso a datos.
- No registres secretos ni información sensible.
- Respeta accesibilidad, teclado, foco visible y `prefers-reduced-motion`.

## Commits

Ejemplos:

- `feat(cats): add cat profile shell`
- `fix(auth): handle expired invitation`
- `docs(architecture): record storage decision`

Commitlint valida el formato localmente y en CI.
