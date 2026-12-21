const DEFAULT_TIME_ZONE = 'America/Bogota';

export function formatDate(value: Date, locale = 'es-CO'): string {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: DEFAULT_TIME_ZONE,
  }).format(value);
}

export function toUtcIsoString(value: Date): string {
  return value.toISOString();
}
