/**
 * Maps a website lead (LeadSubmissionPayload from src/services/leadService.ts)
 * to Meritto lead fields.
 *
 * Field keys come from Meritto > Manage Registration Field > View JSON and the
 * Get Lead Fields API. Notes on this account's fields:
 *  - Text fields accept any value. Dropdowns (marked "dropdown") only accept
 *    values from their Meritto master list — if a value doesn't match, the
 *    route drops just that field and retries, so the lead is never lost.
 *  - Do NOT write: field_message (Ring AI call summary), field_your_age
 *    ("Call Duration"), field_occupation ("Call Classification"), state/city
 *    (dropdowns — we use the text fields field_select_state / field_enter_your_city).
 *  - Name, email, mobile, country_dial_code and search_criteria are set by the route.
 */

type Lead = {
  category?: string;
  source?: string;
  medium?: string;
  content?: string;
  message?: string;
  hearFrom?: string;
  courseType?: string;
  courseName?: string;
  state?: string;
  city?: string;
  extraData?: Record<string, unknown>;
  [key: string]: unknown;
};

const str = (v: unknown): string => (v === undefined || v === null ? "" : String(v).trim());

/**
 * Meritto text fields reject the whole request ("can contain only alphanumeric")
 * for characters like ? / # < > ~ ^, newlines, tabs, emoji and non-Latin script.
 * Tested as accepted: letters, digits, space and , . ' " ( ) - ! @ & % ; * = [ ] { } : |
 */
export function cleanText(v: unknown): string {
  return str(v)
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\//g, "-")
    .replace(/\?/g, ".")
    .replace(/[^A-Za-z0-9 ,.'"()\-!@&%;*=[\]{}:|]/g, "")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, 500);
}

/** Fields that take an email / phone value and must not be text-cleaned. */
const RAW_FIELDS = new Set([
  "field_referral_persons_email",
  "field_referral_persons_contact_number",
]);

/** Meritto "mobile" type custom fields accept plain 10 digits only (tested; "+91-…" is rejected). */
function asMerittoMobile(v: unknown): string {
  const digits = str(v).replace(/\D/g, "").slice(-10);
  return /^[6-9]\d{9}$/.test(digits) ? digits : "";
}

function capitalize(v: unknown): string {
  const s = str(v);
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
}

export function buildMerittoFields(lead: Lead): Record<string, string> {
  const x = (lead.extraData || {}) as Record<string, unknown>;
  const out: Record<string, string> = {};
  const set = (key: string, value: unknown) => {
    const v = RAW_FIELDS.has(key) ? str(value) : cleanText(value);
    if (v) out[key] = v;
  };

  // ---- Common to every form -------------------------------------------------
  set("source", lead.source); // Meritto keeps the first source on existing leads
  set("medium", lead.medium);
  set("field_form_name", lead.source); // which website form (updated every submit)
  set("field_last_activity", lead.source);
  set(
    "field_enquiry_for",
    lead.courseType && lead.courseName && lead.courseType !== lead.courseName
      ? `${lead.courseType} - ${lead.courseName}`
      : lead.courseName || lead.courseType
  );
  set("enquiry", lead.message); // saved only when the lead is first created
  set("field_your_comment", lead.message || lead.content); // saved on every submit
  set("field_purpose_of_enquiry", lead.content);
  set("field_from_where_you_got_to_know_about_us", lead.hearFrom);
  set("field_select_state", lead.state || x.state);
  set("field_enter_your_city", lead.city || x.city);

  // ---- Form-specific extras ---------------------------------------------------
  switch (lead.category) {
    case "ci-business": // CI For Business
      set("field_job_title", x.companyName ? `Company: ${str(x.companyName)}` : "");
      set("field_purpose_of_enquiry", x.purpose || lead.content);
      break;

    case "personality-test": // Eligibility / personality / mental health tests
      set("field_gender", capitalize(x.gender)); // dropdown: Male / Female / Other
      set("field_professional_background", x.proBackground);
      set("field_purpose_of_enquiry", x.purposeGiveTest || lead.content);
      // dropdown (e.g. "Reserved and Dependable", "High Quality of Life");
      // placeholders like "In Progress"/"Eligible" or bare scores are skipped.
      if (x.result && !/^(in progress|eligible|completed|\d+)$/i.test(str(x.result))) {
        set("field_personality_test_result", x.result);
      }
      break;

    case "course-registration": // Counsellor / Mentor registration
      set(
        "field_professional_background",
        [x.qualification, x.experience && `${str(x.experience)} experience`, x.expertise]
          .map(str)
          .filter(Boolean)
          .join(" | ")
      );
      set("field_job_title", "Counsellor / Mentor applicant");
      break;

    case "refer-enquiry": // Refer & Earn — lead = the referrer; store who they referred
      set("field_referral_persons_name", x.referredName);
      set("field_referral_persons_email", x.referredEmail);
      set("field_referral_persons_contact_number", asMerittoMobile(x.referredPhone));
      set("field_course_referring_for", x.courseRefer); // dropdown of course names
      break;

    case "leadform-data": // Refer & Earn — lead = the referred person; store the referrer
      set("field_referral_persons_name", x.referByName);
      set("field_referral_persons_email", x.referByEmail);
      set("field_referral_persons_contact_number", asMerittoMobile(x.referByPhone));
      set("field_course_referring_for", lead.courseName); // dropdown
      break;

    case "book-session": // Counsellors network — book a session
      set(
        "field_purpose_of_enquiry",
        x.counselorName ? `Book session with ${str(x.counselorName)}` : lead.content
      );
      break;

    case "contact-us": // Contact Us + Grievance portal
      if (x.requestType || x.rmName) {
        set(
          "field_purpose_of_enquiry",
          `Grievance: ${str(x.requestType) || "General"}${x.rmName ? ` | RM: ${str(x.rmName)}` : ""}`
        );
      }
      break;

    case "ebook":
      set("field_enquiry_for", x.ebookName ? `Ebook: ${str(x.ebookName)}` : lead.courseName);
      break;

    case "newsletter":
      set(
        "field_enquiry_for",
        x.newsletterName ? `Newsletter: ${str(x.newsletterName)}` : lead.courseName
      );
      break;
  }

  // ---- Ad / campaign attribution (UtmTracker) wins over form labels ----------
  const utm = (x.utmData || {}) as Record<string, unknown>;
  set("source", utm.utm_source);
  set("medium", utm.utm_medium);
  set("campaign", utm.utm_campaign);
  set("field_ad_name", utm.utm_content);
  set("field_adset_name", utm.utm_term);

  return out;
}
