export const defaultLocale = 'es-CO' as const;
export const supportedLocales = ['es-CO'] as const;
export const defaultTimeZone = 'America/Bogota' as const;

export type Locale = (typeof supportedLocales)[number];
