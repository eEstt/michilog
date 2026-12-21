/**
 * Analytics boundary. Phase 0 intentionally sends no events.
 * Vercel Analytics will be the first provider; keep product code provider-agnostic
 * so a future Umami/Plausible migration does not spread vendor calls.
 */
export type AnalyticsEvent = {
  name: string;
  properties?: Record<string, string | number | boolean>;
};

export interface AnalyticsAdapter {
  track(event: AnalyticsEvent): void;
}

export const analytics: AnalyticsAdapter = {
  track: () => undefined,
};
