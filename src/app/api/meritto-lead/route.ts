import { NextResponse } from "next/server";
import { buildMerittoFields, cleanText } from "./fieldMap";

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

/**
 * Work out which fields Meritto rejected. Errors come either keyed by field
 * ({"error_list":{"field_gender":"..."}}) or as a common message
 * ({"error_list":{"common":"Invalid field_last_activity_date"}}).
 */
function findRejectedFields(json: unknown, body: Record<string, unknown>): string[] {
  const errorList = ((json as { data?: { error_list?: Record<string, string> } })?.data
    ?.error_list ?? {}) as Record<string, string>;
  const keys = new Set<string>();
  for (const [key, message] of Object.entries(errorList)) {
    if (key in body) keys.add(key);
    for (const bodyKey of Object.keys(body)) {
      if (String(message).includes(bodyKey) && bodyKey.length > 4) keys.add(bodyKey);
    }
  }
  return [...keys];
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
  // Meritto rejects invalid Indian numbers; skip them up front with a clear reason.
  if (dialCode === "+91" && !/^[6-9]\d{9}$/.test(mobile)) {
    console.warn(`[Meritto] Skipped lead: invalid Indian mobile "${mobile}"`);
    return NextResponse.json(
      { success: false, skipped: true, error: `Invalid Indian mobile number: ${mobile}` },
      { status: 422 }
    );
  }

  const name =
    cleanText(lead.name) || cleanText(email ? email.split("@")[0] : "") || "Website Lead";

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

  // Per-form mapping lives in ./fieldMap.ts. MERITTO_FIELD_MAP (optional env)
  // can add extra direct mappings without a code change.
  const body: Record<string, unknown> = { ...coreBody, ...buildMerittoFields(lead) };
  for (const [ourKey, merittoKeys] of Object.entries(parseFieldMap())) {
    const value = lead[ourKey];
    if (value === undefined || value === null || value === "") continue;
    for (const merittoKey of Array.isArray(merittoKeys) ? merittoKeys : [merittoKeys]) {
      body[merittoKey] = value;
    }
  }

  const coreKeys = new Set(Object.keys(coreBody));
  const droppedFields: string[] = [];

  const post = async (payload: Record<string, unknown>) => {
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

  // Meritto rate-limits (429 "Too many requests"); back off and retry.
  const send = async (payload: Record<string, unknown>) => {
    let result = await post(payload);
    for (const waitMs of [2000, 5000]) {
      if (result.res.status !== 429) break;
      console.warn(`[Meritto] Rate limited, retrying in ${waitMs}ms`);
      await new Promise((r) => setTimeout(r, waitMs));
      result = await post(payload);
    }
    return result;
  };

  try {
    let { res, json } = await send(body);

    // Meritto rejects the whole request if one field is invalid (e.g. a dropdown
    // value not in its master list). Drop only the offending field(s) and retry,
    // so the lead and all other fields still get saved.
    for (let attempt = 0; attempt < 5 && res.status === 400; attempt++) {
      const bad = findRejectedFields(json, body).filter((k) => !coreKeys.has(k) || k === "email");
      if (bad.length === 0) break;
      for (const k of bad) {
        delete body[k];
        droppedFields.push(k);
      }
      console.warn(
        "[Meritto] Dropped rejected field(s), retrying:",
        bad.join(","),
        JSON.stringify(json)
      );
      ({ res, json } = await send(body));
    }

    // Unknown 400 cause: last resort, send only name/email/mobile.
    if (res.status === 400 && Object.keys(body).length > coreKeys.size) {
      console.warn("[Meritto] Retrying with core fields only:", JSON.stringify(json));
      for (const k of Object.keys(body)) if (!coreKeys.has(k)) droppedFields.push(k);
      ({ res, json } = await send(coreBody));
    }

    if (!res.ok || !json?.status) {
      console.error("[Meritto] Lead push failed:", res.status, JSON.stringify(json));
      // 4xx from Meritto = the submitted data was rejected (validation), not an outage.
      const status = res.status === 429 ? 503 : res.status >= 400 && res.status < 500 ? 422 : 502;
      return NextResponse.json(
        {
          success: false,
          error: json?.message || "Meritto rejected the lead",
          details: json?.data,
        },
        { status }
      );
    }

    const leadId = json.data?.lead_id;
    const sentFields = Object.keys(body).filter((k) => k !== "search_criteria");
    console.info(
      `[Meritto] ${json.message || "Lead saved"} lead_id=${leadId ?? "-"} form=${
        lead.category ?? "-"
      } fields=${sentFields.join(",")}${droppedFields.length ? ` dropped=${droppedFields.join(",")}` : ""}`
    );

    return NextResponse.json({
      success: true,
      leadId,
      message: json.message, // "Lead has been created successfully." or "...updated..."
      ...(droppedFields.length ? { droppedFields } : {}),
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
