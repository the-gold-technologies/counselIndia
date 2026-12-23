import type { MetadataRoute } from "next";
import { fetchFromAdmin } from "@/services/apiClient";
import { getBlogs } from "@/services/blogService";
import { getVerifiedCounselors } from "@/services/counselorService";
import { getEvents } from "@/services/eventService";
import { GROWTH_COURSES } from "@/components/growth-courses/data/growthCoursesData";

/**
 * /sitemap.xml: listed in public/robots.txt.
 * Static pages plus every course, blog, counsellor and event from the Admin Panel.
 * Rebuilt at most once an hour, so new admin content shows up without a redeploy.
 */
export const revalidate = 3600;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.counselindia.com").replace(
  /\/+$/,
  ""
);

type Entry = MetadataRoute.Sitemap[number];
type Freq = Entry["changeFrequency"];

// Thank-you, success and test-in-progress pages are left out on purpose
// (several are marked noindex). Courses are listed only at /course/<slug>, their canonical
// address; /courses/<slug> shows the same page.
const STATIC_PAGES: [path: string, priority: number, freq: Freq][] = [
  ["/", 1, "daily"],
  ["/all-courses-list", 0.9, "weekly"],
  ["/growth-courses", 0.8, "weekly"],
  ["/counsellors-network", 0.8, "weekly"],
  ["/membership", 0.8, "monthly"],
  ["/blog", 0.8, "daily"],
  ["/event", 0.7, "weekly"],
  ["/eligibility-test", 0.7, "monthly"],
  ["/mentalhealthtest", 0.7, "monthly"],
  ["/bootcamp", 0.7, "monthly"],
  ["/relationshipcounseling", 0.7, "monthly"],
  ["/Har-Ghar-Counsellor", 0.6, "monthly"],
  ["/ci-business", 0.6, "monthly"],
  ["/about", 0.6, "monthly"],
  ["/alumni", 0.6, "weekly"],
  ["/learners-network", 0.6, "weekly"],
  ["/success-stories", 0.6, "monthly"],
  ["/ebook", 0.6, "weekly"],
  ["/news", 0.5, "weekly"],
  ["/career", 0.5, "weekly"],
  ["/careers", 0.5, "weekly"],
  ["/refer-and-earn", 0.5, "monthly"],
  ["/counsellor-registration", 0.5, "monthly"],
  ["/mentor-registration", 0.5, "monthly"],
  ["/alumni-registration", 0.5, "monthly"],
  ["/ask-question", 0.4, "monthly"],
  ["/newsLetter", 0.4, "monthly"],
  ["/contact-us", 0.5, "yearly"],
  ["/support", 0.4, "yearly"],
  ["/faq", 0.4, "monthly"],
  ["/grievance-from", 0.3, "yearly"],
  ["/terms-condition", 0.3, "yearly"],
  ["/privacy-policy", 0.3, "yearly"],
  ["/refund-policy", 0.3, "yearly"],
  ["/academic-policy", 0.3, "yearly"],
];

function entry(path: string, priority: number, changeFrequency: Freq): Entry {
  return { url: `${SITE_URL}${path}`, changeFrequency, priority };
}

function slugPath(prefix: string, slug: string | null | undefined): string | null {
  const clean = (slug || "").trim();
  return clean ? `${prefix}/${encodeURIComponent(clean)}` : null;
}

/** Every active course (all=true: the site's own list call stops at 100). */
async function getCourseSlugs(): Promise<string[]> {
  try {
    const res = await fetchFromAdmin<{ slug?: string }[]>("/api/courses?status=Active&all=true");
    const raw = res as unknown as { courses?: { slug?: string }[]; data?: { slug?: string }[] };
    const list = raw.courses || raw.data || [];
    return Array.isArray(list) ? list.map((c) => c.slug || "").filter(Boolean) : [];
  } catch (err) {
    console.warn("Sitemap: could not load courses from admin:", err);
    return [];
  }
}

async function safe<T>(load: () => Promise<T[]>, label: string): Promise<T[]> {
  try {
    return await load();
  } catch (err) {
    console.warn(`Sitemap: could not load ${label}:`, err);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courseSlugs, blogs, counsellors, events] = await Promise.all([
    getCourseSlugs(),
    safe(getBlogs, "blogs"),
    safe(() => getVerifiedCounselors(), "counsellors"),
    safe(getEvents, "events"),
  ]);

  const dynamic: [string | null, number, Freq][] = [
    ...courseSlugs.map((s): [string | null, number, Freq] => [
      slugPath("/course", s),
      0.9,
      "weekly",
    ]),
    ...GROWTH_COURSES.map((c): [string | null, number, Freq] => [
      slugPath("/course-detail", c.slug),
      0.7,
      "monthly",
    ]),
    ...blogs.map((b): [string | null, number, Freq] => [
      slugPath("/blog-detail", b.slug),
      0.6,
      "monthly",
    ]),
    ...counsellors.map((c): [string | null, number, Freq] => [
      slugPath("/counsellors-details", c.slug),
      0.5,
      "monthly",
    ]),
    ...events.map((e): [string | null, number, Freq] => [
      slugPath("/events", e.slug),
      0.6,
      "weekly",
    ]),
  ];

  const seen = new Set<string>();
  const all = [
    ...STATIC_PAGES.map(([p, pr, f]) => entry(p, pr, f)),
    ...dynamic.filter(([p]) => p !== null).map(([p, pr, f]) => entry(p as string, pr, f)),
  ];
  return all.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}
