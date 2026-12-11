import type { Metadata } from "next";
import { pageMetadata } from "@/services/pageSeoService";
import { ThankYouSubmitted } from "@/components/common/ThankYouView";

// SEO from Admin → Page SEO (/thanksu); kept out of Google unless changed there.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/thanksu", {
    title: "Successfully | Counsel India",
    robots: { index: false, follow: true },
  });
}

// Old address: /index.php/thanksu (redirected here)
export default function ThanksUPage() {
  return <ThankYouSubmitted bannerTitle="Successfully" title="Successfully" />;
}
