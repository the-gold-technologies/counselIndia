import { fetchFromAdmin } from "./apiClient";
import type { EventDetail, EventSummary, KeyFeatureItem } from "@/types/event";

/** An event as the admin API returns it. */
interface DbEvent {
  id: string;
  slug: string;
  name: string;
  thumbnail: string;
  banner?: string | null;
  date: string;
  time?: string | null;
  type?: string | null;
  address?: string | null;
  price?: number | null;
  seats?: string | null;
  paymentLink?: string | null;
  about?: string[];
  perks?: string[];
  areasFocused?: string[];
  keyBenefits?: string[];
  keyFeatures?: KeyFeatureItem[] | null;
  speakers?: { name: string; designation?: string; image?: string }[];
  faqs?: { question: string; answer?: string }[];
}

const REVALIDATE = { next: { revalidate: 60 } };

function toSummary(e: DbEvent): EventSummary {
  return {
    id: e.id,
    slug: e.slug,
    name: e.name,
    image: e.thumbnail,
    date: e.date,
    address: e.address || "",
    type: e.type || "Online",
  };
}

function toDetail(e: DbEvent): EventDetail {
  return {
    id: e.id,
    slug: e.slug,
    name: e.name,
    banner: e.banner || e.thumbnail,
    address: e.address || "",
    date: e.date,
    time: e.time || "",
    type: e.type || "Online",
    price: e.price || 0,
    seats: e.seats || "",
    paymentLink: e.paymentLink || "",
    about: e.about || [],
    perks: e.perks || [],
    keyFeatures: e.keyFeatures?.length ? e.keyFeatures : undefined,
    areasFocused: e.areasFocused || [],
    keyBenefits: e.keyBenefits || [],
    speakers: (e.speakers || []).map((s, i) => ({
      id: i + 1,
      name: s.name,
      designation: s.designation || "",
      image: s.image || "",
    })),
    faqs: (e.faqs || []).map((f, i) => ({
      id: i + 1,
      question: f.question,
      answer: f.answer || "",
    })),
  };
}

/** Active events from Admin → Events, in list order. Empty list if the admin is down. */
export async function getEvents(): Promise<EventSummary[]> {
  try {
    const res = await fetchFromAdmin<DbEvent[]>("/api/events", REVALIDATE);
    return res.success && Array.isArray(res.data) ? res.data.map(toSummary) : [];
  } catch (err) {
    console.warn("Could not load events from admin:", err);
    return [];
  }
}

/** Events picked for the home page slider (Admin → Events → "Show in home page slider"). */
export async function getHomeEvents(): Promise<EventSummary[]> {
  try {
    const res = await fetchFromAdmin<DbEvent[]>("/api/events?home=1", REVALIDATE);
    return res.success && Array.isArray(res.data) ? res.data.map(toSummary) : [];
  } catch (err) {
    console.warn("Could not load home events from admin:", err);
    return [];
  }
}

/** Old links may carry spaces, "!" or capitals: /events/Masterclass on ... */
export function normalizeEventSlug(slug: string): string {
  let s = slug;
  try {
    s = decodeURIComponent(slug);
  } catch {
    // keep as is
  }
  return s.replace(/[!]/g, "").trim().replace(/\s+/g, "-").toLowerCase();
}

/**
 * One event for /events/<slug>. Null when no such (active) event exists. Any other failure
 * (admin down) is thrown, so an already-built page is kept instead of becoming a 404.
 */
export async function getEventBySlug(slug: string): Promise<EventDetail | null> {
  const key = normalizeEventSlug(slug);
  if (!key) return null;
  try {
    const res = await fetchFromAdmin<DbEvent>(`/api/events/${encodeURIComponent(key)}`, REVALIDATE);
    return res.success && res.data ? toDetail(res.data) : null;
  } catch (err) {
    if (err instanceof Error && err.message.includes("status 404")) return null;
    throw err;
  }
}
