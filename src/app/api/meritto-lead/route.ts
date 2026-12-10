import { NextResponse } from "next/server";

/**
 * Server-side proxy that pushes website leads to Meritto (NoPaperForms).
 * Keys stay on the server — never expose them via NEXT_PUBLIC_*.
 *
 * Docs: https://developer.nopaperforms.com/  (Lead > Create / Create or Update Lead)
 *
 * Env:
 *   MERITTO_ACCESS_KEY   (required)
 *   MERITTO_SECRET_KEY   (required)
 *   MERITTO_LEAD_URL     (optional) defaults to the createOrUpdate endpoint so a
 *                        returning visitor who fills a second form updates their
 *                        existing lead instead of failing as a duplicate.
 *                        Set to https://api.nopaperforms.io/lead/v1/create for create-only.
 *   MERITTO_FIELD_MAP    (optional) JSON mapping our payload keys -> Meritto field keys,
 *                        e.g. {"state":"state","city":"city","courseName":"course"}.
 *                        Only keys configured in Meritto's "Manage Registration Field"
 *                        (see Get Lead Fields API) are accepted, so extras are opt-in.
 */

const DEFAULT_URL = "https://api.nopaperforms.io/lead/v1/createOrUpdate";

type IncomingLead = {
  name?: string;
  email?: string;
  mobile?: string;
  countryCode?: string;
  [key: string]: unknown;
};

function normalizeMobile(mobile: string | undefined, dialCode: string): string {
  let digits = (mobile || "").replace(/\D/g, "");
  const codeDigits = dialCode.replace(/\D/g, "");
  // Strip a leading country code or trunk zero if the user typed it into the number.
  if (codeDigits && digits.length > 10 && digits.startsWith(codeDigits)) {
    digits = digits.slice(codeDigits.length);
  }
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

// Values may be a single Meritto key or a list (one form value -> several Meritto fields).
function parseFieldMap(): Record<string, string | string[]> {
  const raw = process.env.MERITTO_FIELD_MAP;
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    console.warn("[Meritto] MERITTO_FIELD_MAP is not valid JSON, ignoring it.");
    return {};
  }
}

export async function POST(request: Request) {
  const accessKey = process.env.MERITTO_ACCESS_KEY;
  const secretKey = process.env.MERITTO_SECRET_KEY;
  if (!accessKey || !secretKey) {
    return NextResponse.json(
      { success: false, error: "Meritto keys are not configured" },
      { status: 500 }
    );
  }

  let lead: IncomingLead;
  try {
    lead = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON" }, { status: 400 });
  }

  const email = (lead.email || "").trim();
  const dialCode = (lead.countryCode || "").trim().startsWith("+")
    ? (lead.countryCode as string).trim()
    : "+91";
  const mobile = normalizeMobile(lead.mobile, dialCode);

  // Our Meritto account marks Mobile (and Name) as required, so email-only
  // sign-ups (e.g. newsletter) are skipped here — they still go to the CMS.
  if (!mobile) {
    return NextResponse.json(
      { success: false, skipped: true, error: "Mobile is required by Meritto" },
      { status: 422 }
    );
  }

  const name = String(lead.name || "").trim() || (email ? email.split("@")[0] : "Website Lead");

  const coreBody: Record<string, unknown> = { name };
  if (email) coreBody.email = email;
  if (mobile) {
    coreBody.mobile = mobile;
    coreBody.country_dial_code = dialCode;
  }

  const url = process.env.MERITTO_LEAD_URL || DEFAULT_URL;
  if (url.includes("createOrUpdate")) {
    coreBody.search_criteria = mobile ? "mobile" : "email";
  }

  const body: Record<string, unknown> = { ...coreBody };
  for (const [ourKey, merittoKeys] of Object.entries(parseFieldMap())) {
    const value = lead[ourKey];
    if (value === undefined || value === null || value === "") continue;
    for (const merittoKey of Array.isArray(merittoKeys) ? merittoKeys : [merittoKeys]) {
      body[merittoKey] = value;
    }
  }

  // Ad/campaign attribution: UTM values (captured by UtmTracker) win over the
  // form's own source/medium labels for Meritto's source / medium / campaign.
  const utm = (lead.extraData as { utmData?: Record<string, string> } | undefined)?.utmData;
  if (utm?.utm_source) body.source = utm.utm_source;
  if (utm?.utm_medium) body.medium = utm.utm_medium;
  if (utm?.utm_campaign) body.campaign = utm.utm_campaign;
  if (utm?.utm_content) body.field_ad_name = utm.utm_content; // Meta/Google: ad name
  if (utm?.utm_term) body.field_adset_name = utm.utm_term; // ad set / keyword

  const hasExtraFields = Object.keys(body).length > Object.keys(coreBody).length;

  const send = async (payload: Record<string, unknown>) => {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "access-key": accessKey,
        "secret-key": secretKey,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    return { res, json: await res.json().catch(() => null) };
  };

  try {
    let { res, json } = await send(body);

    // Mapped extra fields (e.g. a dropdown value Meritto doesn't recognise) can
    // cause a 400. Don't lose the lead — retry with only name/email/mobile.
    if (res.status === 400 && hasExtraFields) {
      console.warn("[Meritto] Extra fields rejected, retrying core fields:", JSON.stringify(json));
      ({ res, json } = await send(coreBody));
    }

    if (!res.ok || !json?.status) {
      console.error("[Meritto] Lead push failed:", res.status, JSON.stringify(json));
      return NextResponse.json(
        {
          success: false,
          error: json?.message || "Meritto rejected the lead",
          details: json?.data,
        },
        { status: 502 }
      );
    }

    const leadId = json.data?.lead_id;
    const sentFields = Object.keys(body).filter((k) => k !== "search_criteria");
    console.info(
      `[Meritto] ${json.message || "Lead saved"} lead_id=${leadId ?? "-"} endpoint=${url
        .split("/")
        .pop()} fields=${sentFields.join(",")}`
    );

    return NextResponse.json({
      success: true,
      leadId,
      message: json.message, // "Lead has been created successfully." or "...updated..."
      ...(process.env.NODE_ENV !== "production" ? { sent: body } : {}),
    });
  } catch (error) {
    console.error("[Meritto] Request error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Meritto request failed",
      },
      { status: 502 }
    );
  }
}
