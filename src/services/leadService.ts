/**
 * Lead Submission Service for Counsel India
 * Submits public website leads to the centralized Admin Panel API
 * Each form maps strictly to its respective leads table/category.
 */

import { getStoredUtm } from "@/components/common/UtmTracker";

export type LeadCategory =
  | "subscription"
  | "landing-page"
  | "exit-intent"
  | "contact-us"
  | "book-session"
  | "ci-business"
  | "personality-test"
  | "ebook"
  | "newsletter"
  | "courses-enquiry"
  | "utm-data"
  | "landing-page-utm"
  | "course-registration"
  | "ask-question"
  | "app-data"
  | "certificate-data"
  | "leadform-data"
  | "refer-enquiry";

export interface LeadSubmissionPayload {
  category: LeadCategory;
  name?: string;
  email?: string;
  mobile?: string;
  countryCode?: string;
  state?: string;
  city?: string;
  medium?: string;
  source?: string;
  content?: string;
  message?: string;
  hearFrom?: string;
  courseType?: string;
  courseName?: string;
  extraData?: Record<string, any>;
}

const CANDIDATE_KEY = "ci_candidate_info";

/** Contact details of the last test taker, so a later test result can reach the same Meritto lead. */
export function getStoredCandidate(): {
  name?: string;
  email?: string;
  mobile?: string;
  countryCode?: string;
} {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(CANDIDATE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function pushToMeritto(payload: LeadSubmissionPayload) {
  if (typeof window === "undefined") return;
  if (!payload.mobile) return; // Mobile is a required field in our Meritto account

  if (payload.category === "personality-test") {
    try {
      const { name, email, mobile, countryCode } = payload;
      localStorage.setItem(CANDIDATE_KEY, JSON.stringify({ name, email, mobile, countryCode }));
    } catch {
      /* storage unavailable — result update just won't reach Meritto */
    }
  }

  fetch("/api/meritto-lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true, // survive redirects/navigation right after submit
  })
    .then(async (res) => {
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        // Non-blocking: the form already succeeded (CMS). Just report why the CRM copy failed.
        console.warn(
          `[Meritto] Lead not saved to Meritto CRM (${payload.category ?? "form"}): ${describeMerittoFailure(res.status, data)}`
        );
      } else if (process.env.NODE_ENV !== "production") {
        console.info("[Meritto] Saved:", data);
      }
    })
    .catch(() =>
      console.warn(
        "[Meritto] Lead not saved to Meritto CRM: network error reaching /api/meritto-lead"
      )
    );
}

export async function submitLead(
  payload: LeadSubmissionPayload
): Promise<{ success: boolean; data?: any; message?: string; error?: string }> {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_API_URL || "";

  // 1. Capture UTM tracking parameters if visitor arrived through an ad/campaign
  const storedUtm = getStoredUtm();
  const enrichedExtraData = {
    ...(payload.extraData || {}),
    ...(storedUtm ? { utmData: storedUtm } : {}),
  };

  const finalPayload: LeadSubmissionPayload = {
    ...payload,
    extraData: enrichedExtraData,
  };

  // 2. Push the same lead to Meritto in parallel. Fire-and-forget: a Meritto
  //    failure must never block or fail the form (CMS remains source of truth).
  pushToMeritto(finalPayload);

  try {
    const res = await fetch(`${adminUrl}/api/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(finalPayload),
    });

    const json = await res.json().catch(() => null);

    if (!res.ok || json?.success === false) {
      const serverMessage = typeof json?.error === "string" ? json.error : json?.message;
      console.error(
        `[LeadService] CMS rejected lead (${payload.category}) HTTP ${res.status}:`,
        serverMessage || json
      );
      return { success: false, error: friendlyError(res.status, serverMessage) };
    }

    return { success: true, ...(json || {}) };
  } catch (error: any) {
    console.error(`[LeadService] Error submitting lead to category '${payload.category}':`, error);
    return {
      success: false,
      error: navigator.onLine === false ? MESSAGES.offline : MESSAGES.network,
    };
  }
}

/** Visitor-facing messages for a failed form submission. */
export const MESSAGES = {
  offline: "You appear to be offline. Please check your internet connection and try again.",
  network: "We couldn't reach our server. Please check your connection and try again.",
  server: "Our server is having trouble right now. Please try again in a few minutes.",
  rateLimit: "Too many attempts. Please wait a minute and try again.",
  generic: "Something went wrong while submitting your details. Please try again.",
};

function friendlyError(status: number, serverMessage?: string): string {
  if (status === 429) return MESSAGES.rateLimit;
  if (status >= 500) return MESSAGES.server;
  // 4xx: the CMS validation message is usually meaningful (e.g. "Invalid email")
  // — show it if it reads like a sentence, otherwise fall back to the generic one.
  if (serverMessage && serverMessage.length < 160 && !/[{}<>]|Error:|at /.test(serverMessage)) {
    return serverMessage;
  }
  return MESSAGES.generic;
}

/** Turn the Meritto route's response into a readable reason for the console. */
function describeMerittoFailure(status: number, data: any): string {
  if (data?.skipped) return data.error || "skipped";
  const fieldErrors = data?.details?.error_list
    ? Object.values(data.details.error_list as Record<string, string>).join("; ")
    : "";
  if (status === 503) return "Meritto is rate-limiting requests (too many requests).";
  if (status === 500) return data?.error || "Meritto keys are not configured on the server.";
  if (status === 502) return "Could not reach Meritto (network / Meritto outage).";
  return fieldErrors || data?.error || `HTTP ${status}`;
}
