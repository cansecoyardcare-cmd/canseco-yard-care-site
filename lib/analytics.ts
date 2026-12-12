/**
 * GA4 click helpers. They do nothing unless NEXT_PUBLIC_GA_MEASUREMENT_ID
 * is a GA4 measurement id and gtag is on the page.
 */
export type AnalyticsEvent = "phone_click" | "work_request_click" | "client_hub_click";

const GA_MEASUREMENT_ID = /^G-[A-Za-z0-9]+$/;

export function gaMeasurementId(): string | null {
  const value = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
  return GA_MEASUREMENT_ID.test(value) ? value : null;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: AnalyticsEvent, placement?: string) {
  if (!gaMeasurementId()) return;
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", name, placement ? { placement } : {});
}
