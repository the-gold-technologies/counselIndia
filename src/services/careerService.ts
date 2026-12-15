import { fetchFromAdmin } from "./apiClient";
import type { JobOpening } from "@/types/career";

/** A job opening as the admin API returns it. */
interface DbJobOpening {
  id: string;
  title: string;
  summary?: string | null;
  description?: string | null;
  applyUrl: string;
}

/** Live openings from Admin → Job Openings, in list order. Empty list if the admin is down. */
export async function getJobOpenings(): Promise<JobOpening[]> {
  try {
    const res = await fetchFromAdmin<DbJobOpening[]>("/api/job-openings", {
      next: { revalidate: 60 },
    });
    if (!res.success || !Array.isArray(res.data)) return [];
    return res.data.map((j) => ({
      id: j.id,
      title: j.title,
      summary: j.summary || "",
      description: j.description || "",
      applyUrl: j.applyUrl,
    }));
  } catch (err) {
    console.warn("Could not load job openings from admin:", err);
    return [];
  }
}
