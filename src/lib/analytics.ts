import posthog from "posthog-js";

export function getOrCreateDistinctId(): string {
  if (typeof window === "undefined") return "anon_server";
  try {
    let did = localStorage.getItem("tnn_distinct_id");
    if (!did) {
      did = "anon_" + Math.random().toString(36).substring(2, 10) + Date.now().toString(36).substring(4);
      localStorage.setItem("tnn_distinct_id", did);
    }
    return did;
  } catch {
    return "anon_fallback";
  }
}

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "sess_server";
  try {
    let sid = sessionStorage.getItem("tnn_session_id");
    if (!sid) {
      sid = "sess_" + Math.random().toString(36).substring(2, 10) + Date.now().toString(36).substring(4);
      sessionStorage.setItem("tnn_session_id", sid);
    }
    return sid;
  } catch {
    return "sess_fallback";
  }
}

const BOT_UA_REGEX =
  /HeadlessChrome|Playwright|Puppeteer|bot|crawl|spider|lighthouse|ahrefs|semrush|bytespider|gptbot|claudebot|bingpreview/i;

export function isBotOrInternal(): boolean {
  if (typeof window === "undefined") return true;
  try {
    if (localStorage.getItem("tnn_internal") === "true") return true;
    if (window.location.hostname === "localhost" || window.location.hostname.endsWith(".vercel.app")) {
      return true;
    }
    if (navigator.webdriver || BOT_UA_REGEX.test(navigator.userAgent || "")) {
      return true;
    }
  } catch {
    // ignore storage errors
  }
  return false;
}

function mapBudgetToValue(budget: string): number {
  const b = (budget || "").toLowerCase();
  if (b.includes("10,000") || b.includes("10k")) return 10000;
  if (b.includes("5,000") || b.includes("5k")) return 5000;
  if (b.includes("3,000") || b.includes("3k")) return 3000;
  if (b.includes("1,500")) return 1500;
  return 1000;
}

export function trackEvent(eventName: string, properties?: Record<string, any>) {
  if (typeof window === "undefined") return;
  if (isBotOrInternal()) return;

  const distinctId = getOrCreateDistinctId();
  const sessionId = getOrCreateSessionId();
  const pathname = window.location.pathname + window.location.search + window.location.hash;
  const referrer = document.referrer || "";

  // 1. First-party database persistence & PostHog server forwarding
  try {
    const payload = JSON.stringify({
      event: eventName,
      pathname,
      referrer,
      session_id: sessionId,
      distinct_id: distinctId,
      properties: properties || {},
    });

    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/track", blob);
    } else {
      fetch("/api/analytics/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch (err) {
    console.debug("[Analytics Track Error]", err);
  }

  // 2. PostHog Client JS
  try {
    posthog.capture(eventName, {
      ...properties,
      $current_url: pathname,
      distinct_id: distinctId,
    });
  } catch (err) {
    console.debug("[PostHog Track Error]", err);
  }

  // 3. Google Analytics & Google Ads Event
  try {
    if (typeof (window as any).gtag === "function") {
      (window as any).gtag("event", eventName, properties);

      if (eventName === "lead_submitted") {
        (window as any).gtag("event", "generate_lead", {
          service_category: properties?.service || "General",
          value: mapBudgetToValue(properties?.budget || ""),
          currency: "USD",
        });
        (window as any).gtag("event", "conversion", {
          send_to: "AW-10987292991",
          ...properties,
        });
      }
    }
  } catch (err) {
    console.debug("[Google Analytics Track Error]", err);
  }
}

export const trackAgencyEvent = {
  serviceIntent: (serviceSlug: string, sourceSection: string) =>
    trackEvent("service_intent_clicked", {
      service_slug: serviceSlug,
      source_section: sourceSection,
    }),

  portfolioFilter: (category: string) =>
    trackEvent("portfolio_filtered", { category }),

  caseStudyEngaged: (projectSlug: string, scrollDepth: number, timeSec: number) =>
    trackEvent("case_study_engaged", {
      project_slug: projectSlug,
      scroll_depth: scrollDepth,
      time_sec: timeSec,
    }),

  formStarted: (preselectedService?: string) =>
    trackEvent("lead_form_started", { service: preselectedService ?? "none" }),

  budgetSelected: (budgetRange: string, service: string) =>
    trackEvent("lead_budget_selected", {
      budget_range: budgetRange,
      service,
    }),

  leadSubmitted: (payload: { service: string; budget: string; hasCompany: boolean }) =>
    trackEvent("lead_submitted", payload),

  directContactClicked: (method: "whatsapp" | "email" | "google_maps") =>
    trackEvent("direct_contact_clicked", { method }),
};
