import type { Metadata } from "next";
import BootcampView from "@/components/bootcamp/BootcampView";
import { pageMetadata } from "@/services/pageSeoService";

// Recreates the old site's /bootcamp page. SEO from Admin → Page SEO.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/bootcamp", {
    title: "Master Competitive Exams with a Healthy Mind: Exclusive Bootcamp | Counsel India",
    description:
      "Counsel India's free 1-day bootcamp for CAT, GMAT, GRE, UPSC, NEET and board exam aspirants: mindfulness, stress management, study techniques and exam strategy.",
  });
}

export default function BootcampPage() {
  return <BootcampView />;
}
