import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { pageMetadata } from "@/services/pageSeoService";
import { getHomeEvents } from "@/services/eventService";

// The Events slider comes from Admin → Events; changes show within a minute.
export const revalidate = 60;

// SEO from Admin → Page SEO; these values are used when nothing is saved there.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/", {
    title: "Counsel India - Online Psychology Courses & Therapy",
    description:
      "Counsel India is the best place for Online psychology & psychology therapist. Get an internship in psychology from a top psychologist in India and a career as a psychologist in India.",
  });
}

export default async function Page() {
  const events = await getHomeEvents();
  return <HomePage events={events} />;
}
