/**
 * Lightweight GA4 event helper. Safe to call anywhere on the client:
 * does nothing if GA isn't configured (NEXT_PUBLIC_GA_ID not set) or on the server.
 *
 * Mark these events as "key events" (conversions) in GA4:
 *   generate_lead, whatsapp_click, phone_click
 */
type GtagFn = (command: "event", name: string, params?: Record<string, unknown>) => void;

export function trackEvent(name: string, params?: Record<string, unknown>) {
    if (typeof window === "undefined") return;
    const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
    if (typeof gtag === "function") gtag("event", name, params);
}
