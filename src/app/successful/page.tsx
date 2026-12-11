import type { Metadata } from "next";
import { pageMetadata } from "@/services/pageSeoService";
import { ThankYouSubmitted } from "@/components/common/ThankYouView";

// SEO from Admin → Page SEO (/successful); kept out of Google unless changed there.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/successful", {
    title: "Submitted Successfully | Counsel India",
    robots: { index: false, follow: true },
  });
}

export default function SuccessfulPage() {
  return <ThankYouSubmitted title="Submitted Successfully!" />;
}
