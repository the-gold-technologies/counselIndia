import type { Metadata } from "next";
import RelationshipPsychologyView from "@/components/relationship/RelationshipPsychologyView";
import { pageMetadata } from "@/services/pageSeoService";

// Recreates the old site's /relationshipcounseling page. SEO from Admin → Page SEO.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/relationshipcounseling", {
    title: "Relationship Psychology Course | Counsel India",
    description:
      "Counsel India's Relationship Psychology Growth Course: understand your relationships, identify emotional triggers and strengthen your bond with your loved ones.",
  });
}

export default function RelationshipCounselingPage() {
  return <RelationshipPsychologyView />;
}
