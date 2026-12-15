import { Metadata } from "next";
import CareerView from "@/components/career/CareerView";
import { pageMetadata } from "@/services/pageSeoService";
import { getJobOpenings } from "@/services/careerService";

// Openings come from Admin → Job Openings; changes show here within a minute.
export const revalidate = 60;

const fallbackMetadata: Metadata = {
  title: "Careers | Current Openings at Counsel India",
  description:
    "Explore career opportunities with Counsel India. Join India's leading Psychology Learning EdTech Platform. Find current job openings and apply today.",
};

// SEO from Admin → Page SEO; the values above are used when nothing is saved there.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/careers", fallbackMetadata);
}

export default async function CareersPage() {
  const jobs = await getJobOpenings();
  return <CareerView jobs={jobs} />;
}
