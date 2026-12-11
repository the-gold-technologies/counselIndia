import type { Metadata } from "next";
import { pageMetadata } from "@/services/pageSeoService";
import { ThankYouCallback, WHATSAPP_COMMUNITY_URL } from "@/components/common/ThankYouView";

// SEO from Admin → Page SEO (/thank-you-for-refer); kept out of Google unless changed there.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/thank-you-for-refer", {
    title: "Thank You for Your Referral | Counsel India",
    robots: { index: false, follow: true },
  });
}

// Old address: /index.php/thank-you-for-refer (redirected here). The old page had no heading.
export default function ThankYouForReferPage() {
  return (
    <ThankYouCallback
      buttons={[
        { label: "Go Back Home", href: "/" },
        { label: "Join Whatsapp", href: WHATSAPP_COMMUNITY_URL },
      ]}
    />
  );
}
