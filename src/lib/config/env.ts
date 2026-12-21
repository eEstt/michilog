/**
 * Environment validation is intentionally introduced with the first server integration
 * in Phase 1. Keep secrets out of client modules and never commit .env files.
 */
export const appConfig = {
  locale: 'es-CO',
  timeZone: 'America/Bogota',
} as const;
