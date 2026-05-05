import Cookies from "js-cookie";

export interface CookieConsent {
  necessary: boolean;
  analytics: boolean;
  functional: boolean;
}

export const COOKIE_NAMES = {
  CONSENT: "cookie-consent",
  ANALYTICS: "analytics-consent",
  FUNCTIONAL: "functional-consent",
  CART: "cart-storage",
} as const;

export const getCookieConsent = (): CookieConsent | null => {
  const consent = Cookies.get(COOKIE_NAMES.CONSENT);
  if (!consent) return null;
  
  try {
    return JSON.parse(consent);
  } catch {
    return null;
  }
};

export const setCookieConsent = (consent: CookieConsent): void => {
  Cookies.set(COOKIE_NAMES.CONSENT, JSON.stringify(consent), {
    expires: 365,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
};

export const hasConsent = (category: keyof CookieConsent): boolean => {
  const consent = getCookieConsent();
  return consent?.[category] ?? false;
};

export const setCookie = (
  name: string, 
  value: string, 
  options?: {
    expires?: number;
    path?: string;
    domain?: string;
    secure?: boolean;
    sameSite?: "strict" | "lax" | "none";
  }
): void => {
  const defaultOptions = {
    expires: 365,
    sameSite: "strict" as const,
    secure: process.env.NODE_ENV === "production",
  };

  Cookies.set(name, value, { ...defaultOptions, ...options });
};

export const getCookie = (name: string): string | undefined => {
  return Cookies.get(name);
};

export const removeCookie = (name: string): void => {
  Cookies.remove(name);
};

// GDPR-compliant analytics tracking
export const trackEvent = (eventName: string, properties?: Record<string, any>): void => {
  if (!hasConsent("analytics")) return;
  
  // Only track if user has given consent
  console.log("Analytics event:", eventName, properties);
  
  // Here you would integrate with your analytics provider
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", eventName, properties);
  }
};

// Check if user is in EU
export const isInEU = (): boolean => {
  // This is a simplified check - use a proper geolocation service
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const euTimezones = [
    "Europe/Amsterdam", "Europe/Athens", "Europe/Berlin", "Europe/Brussels",
    "Europe/Bucharest", "Europe/Budapest", "Europe/Copenhagen", "Europe/Dublin",
    "Europe/Helsinki", "Europe/Lisbon", "Europe/London", "Europe/Luxembourg",
    "Europe/Madrid", "Europe/Paris", "Europe/Prague", "Europe/Riga",
    "Europe/Rome", "Europe/Sofia", "Europe/Stockholm", "Europe/Vienna",
    "Europe/Vilnius", "Europe/Warsaw"
  ];
  
  return euTimezones.includes(timezone);
};

// Get user"s country (simplified)
export const getUserCountry = (): string => {
  // In production, use a proper geolocation service
  return "GB";
}; 