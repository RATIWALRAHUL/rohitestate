"use client";

import { Analytics, type BeforeSend as AnalyticsBeforeSend } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { BeforeSendMiddleware as SpeedInsightsBeforeSend } from "@vercel/speed-insights";

// Analytics/SpeedInsights report the page URL as telemetry. Admin routes can
// carry one-time secrets in the query string (e.g. a password-reset token),
// so: skip telemetry entirely on /admin, and strip query strings everywhere
// else so no stray params ever leak into third-party analytics.
function redactUrl(rawUrl: string): string {
  return new URL(rawUrl, "http://localhost").pathname;
}

const analyticsBeforeSend: AnalyticsBeforeSend = (event) => {
  if (new URL(event.url, "http://localhost").pathname.startsWith("/admin")) return null;
  return { ...event, url: redactUrl(event.url) };
};

const speedInsightsBeforeSend: SpeedInsightsBeforeSend = (event) => {
  if (new URL(event.url, "http://localhost").pathname.startsWith("/admin")) return null;
  return { ...event, url: redactUrl(event.url) };
};

export function Telemetry() {
  return (
    <>
      <Analytics beforeSend={analyticsBeforeSend} />
      <SpeedInsights beforeSend={speedInsightsBeforeSend} />
    </>
  );
}
