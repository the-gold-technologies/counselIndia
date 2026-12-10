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

function pushToMeritto(payload: LeadSubmissionPayload) {
  if (typeof window === "undefined") return;
  if (!payload.mobile) return; // Mobile is a required field in our Meritto account

  fetch("/api/meritto-lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true, // survive redirects/navigation right after submit
  })
    .then(async (res) => {
      const data = await res.json().catch(() => null);
      if (!res.ok) console.warn("[LeadService] Meritto push failed:", data);
      else if (process.env.NODE_ENV !== "production") console.info("[LeadService] Meritto:", data);
    })
    .catch((err) => console.warn("[LeadService] Meritto push error:", err));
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

    if (!res.ok) {
      const errText = await res.text();
      try {
        const parsed = JSON.parse(errText);
        return { success: false, error: parsed.error || "Submission failed" };
      } catch {
        return { success: false, error: errText || "Submission failed" };
      }
    }

    const json = await res.json();
    return json;
  } catch (error: any) {
    console.error(`[LeadService] Error submitting lead to category '${payload.category}':`, error);
    return {
      success: false,
      error: error?.message || "Failed to submit lead",
    };
  }
}
