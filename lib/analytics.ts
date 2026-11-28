/**
 * Conversion Tracking Foundation for Kelly's Ice Cream
 * Tracks key local store intents: Phone clicks, Direction clicks, Menu usage, and Cake inquiries.
 * Supports Google Analytics (gtag), Plausible, or custom event telemetry without external blocking scripts.
 */

type ConversionEvent =
  | "phone_click"
  | "direction_click"
  | "menu_category_view"
  | "menu_search"
  | "menu_print"
  | "flavor_search"
  | "cake_inquiry_start"
  | "cake_inquiry_submit"
  | "itinerary_link_click";

interface EventParams {
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    gtag?: (
      command: "event",
      action: string,
      params?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(event: ConversionEvent, params: EventParams = {}) {
  if (typeof window === "undefined") return;

  const payload = {
    ...params,
    timestamp: new Date().toISOString(),
    path: window.location.pathname,
  };

  // Google Analytics 4 (if configured via tag manager or gtag)
  if (typeof window.gtag === "function") {
    window.gtag("event", event, payload);
  }

  // Debug event logging in development
  if (process.env.NODE_ENV === "development") {
    console.log(`[Conversion Event: ${event}]`, payload);
  }
}

export const conversion = {
  phoneClick: (locationLabel: string) => {
    trackEvent("phone_click", { location: locationLabel });
  },
  directionClick: (locationLabel: string, mapService: "google" | "apple" | "waze" = "google") => {
    trackEvent("direction_click", { location: locationLabel, service: mapService });
  },
  menuView: (category: string) => {
    trackEvent("menu_category_view", { category });
  },
  menuSearch: (query: string) => {
    trackEvent("menu_search", { query });
  },
  menuPrint: () => {
    trackEvent("menu_print");
  },
  flavorSearch: (query: string, category: string) => {
    trackEvent("flavor_search", { query, category });
  },
  cakeInquirySubmit: (size: string, bottomFlavor: string, topFlavor: string) => {
    trackEvent("cake_inquiry_submit", { size, bottomFlavor, topFlavor });
  },
  itineraryClick: (itineraryId: string, partnerUrl: string) => {
    trackEvent("itinerary_link_click", { itinerary: itineraryId, url: partnerUrl });
  },
};
