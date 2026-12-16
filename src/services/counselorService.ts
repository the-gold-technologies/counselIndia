import { fetchFromAdmin } from "./apiClient";
import { CounselorItem, DbCounselor } from "@/types/counselor";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function compact(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

/**
 * Transforms a database counselor record into the CounselorItem interface
 */
export function mapDbCounselorToItem(item: DbCounselor, index = 0): CounselorItem {
  const uniqueKey = item.liveId || item.id || String(item.sNo || index + 1);
  const numericId =
    parseInt(item.liveId || String(item.sNo || index + 1), 10) || (item.sNo ?? index + 1);
  const designationSlug = item.designation ? slugify(item.designation) : "";
  const slug = `${slugify(item.name || "")}${designationSlug ? `-${designationSlug}` : ""}-${uniqueKey}`;

  // Clean experience format
  let exp = item.experience || "";
  if (exp && !exp.toLowerCase().includes("year")) {
    exp = `${exp} years`;
  }

  // Clean image URL
  let img = (item.image || "").trim();
  if (img) {
    img = img.replace("/counsellor//", "/counsellor/").replace("/counselor//", "/counselor/");
  }

  return {
    id: numericId,
    slug,
    name: item.name || "",
    designation: item.designation || "",
    image: img,
    experience: exp,
    language: item.language || "",
    fees: item.councellFees
      ? String(item.councellFees)
      : item.expectedCharges
        ? String(item.expectedCharges)
        : "",
    location: item.city || item.country || "",
    rating: 5,
    isAvailable: item.isApproved !== false && item.status !== "Inactive",
    whatBringsYou: item.whatBringsYou || "",
    about: item.about || "",
    education: item.education || "",
    experienceDetails: exp,
    achievements: item.achievements || "",
  };
}

/**
 * Fetches "Show at top" counsellors (active trainers) marked in the Admin Panel
 */
export async function getFeaturedCounselors(): Promise<CounselorItem[]> {
  try {
    const res = await fetchFromAdmin<DbCounselor[]>(
      "/api/counsellors?status=verified&featured=true&all=true"
    );
    if (!res.success || !Array.isArray(res.data)) return [];
    return res.data.map((c, idx) => mapDbCounselorToItem(c, idx));
  } catch (error) {
    console.error("Failed to fetch featured counsellors from Admin API:", error);
    return [];
  }
}

/**
 * Fetches verified counsellors from the Admin Panel API
 */
export async function getVerifiedCounselors(search?: string): Promise<CounselorItem[]> {
  try {
    const queryParams = new URLSearchParams();
    queryParams.set("status", "verified");
    queryParams.set("all", "true");
    if (search && search.trim()) {
      queryParams.set("search", search.trim());
    }

    const res = await fetchFromAdmin<DbCounselor[]>(`/api/counsellors?${queryParams.toString()}`);

    if (!res.success || !Array.isArray(res.data)) {
      return [];
    }

    // Same order as the old site's counsellor list: the Admin "position" field
    // (lowest first), then the Admin API order.
    const sorted = res.data
      .map((c, idx) => ({ c, idx }))
      .sort(
        (a, b) =>
          (a.c.position || Number.MAX_SAFE_INTEGER) - (b.c.position || Number.MAX_SAFE_INTEGER) ||
          a.idx - b.idx
      )
      .map(({ c }) => c);

    return sorted.map((c, idx) => mapDbCounselorToItem(c, idx));
  } catch (error) {
    console.error("Failed to fetch verified counsellors from Admin API:", error);
    return [];
  }
}

/**
 * Fetches a single counsellor by liveId, cuid, or slug from the Admin Panel API
 */
export async function getCounselorByIdOrSlug(idOrSlug: string): Promise<CounselorItem | null> {
  try {
    const normalizedTarget = idOrSlug.toLowerCase().trim();
    // The old site dropped punctuation from names ("Dr.Niharika Ghosh" → "drniharika-ghosh"),
    // so names are also compared with every non-alphanumeric character removed.
    const compactTarget = compact(normalizedTarget);
    const nameInTarget = (name: string) => {
      const nameSlug = slugify(name || "");
      const nameCompact = compact(name || "");
      return (
        (!!nameSlug && normalizedTarget.includes(nameSlug)) ||
        (!!nameCompact && compactTarget.includes(nameCompact))
      );
    };

    // Helper to verify if candidate counselor actually matches the requested idOrSlug
    const isCounselorMatch = (
      counselorName: string,
      counselorId?: string,
      counselorLiveId?: string
    ) => {
      // If query is an exact ID or CUID match
      if (idOrSlug === counselorId || idOrSlug === counselorLiveId) {
        return true;
      }
      // If query is numeric and matches liveId or counselorId
      if (!isNaN(Number(idOrSlug)) && (counselorLiveId === idOrSlug || counselorId === idOrSlug)) {
        return true;
      }
      // If slug contains the counselor's slugified name
      const nameSlug = slugify(counselorName || "");
      if (nameInTarget(counselorName) || (nameSlug && nameSlug.includes(normalizedTarget))) {
        return true;
      }
      return false;
    };

    // 1. Try to extract trailing numeric ID if slug format (e.g. name-designation-683)
    const parts = idOrSlug.split("-");
    const trailingId = parts[parts.length - 1];
    const lookupId = !isNaN(Number(trailingId)) ? trailingId : idOrSlug;

    // 2. Fetch directly by ID/liveId from Admin
    try {
      const singleRes = await fetchFromAdmin<DbCounselor>(
        `/api/counsellors/${encodeURIComponent(lookupId)}`
      );
      if (
        singleRes.success &&
        singleRes.data &&
        isCounselorMatch(singleRes.data.name, singleRes.data.id, singleRes.data.liveId)
      ) {
        return mapDbCounselorToItem(singleRes.data);
      }
    } catch {
      // If direct ID lookup misses, fallback to searching all verified counsellors
    }

    // If lookupId differed from full idOrSlug, also try direct fetch with idOrSlug (e.g. cuid)
    if (lookupId !== idOrSlug) {
      try {
        const singleRes = await fetchFromAdmin<DbCounselor>(
          `/api/counsellors/${encodeURIComponent(idOrSlug)}`
        );
        if (
          singleRes.success &&
          singleRes.data &&
          isCounselorMatch(singleRes.data.name, singleRes.data.id, singleRes.data.liveId)
        ) {
          return mapDbCounselorToItem(singleRes.data);
        }
      } catch {}
    }

    // 3. Fallback: Search all verified counsellors
    const all = await getVerifiedCounselors();

    const matched =
      all.find((c) => c.slug.toLowerCase() === normalizedTarget) ||
      all.find((c) => nameInTarget(c.name)) ||
      all.find((c) => String(c.id) === lookupId && isCounselorMatch(c.name, String(c.id))) ||
      all.find((c) => String(c.id) === idOrSlug);

    return matched || null;
  } catch (error) {
    console.error(`Failed to fetch counsellor for ${idOrSlug}:`, error);
    return null;
  }
}
