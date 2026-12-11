import type { Metadata } from "next";
import { pageMetadata } from "@/services/pageSeoService";
import {
  CHATBOT_URL,
  ThankYouCallback,
  WHATSAPP_COMMUNITY_URL,
} from "@/components/common/ThankYouView";

// SEO from Admin → Page SEO (/thank-you-course); kept out of Google unless changed there.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/thank-you-course", {
    title: "Thank You | Counsel India",
    robots: { index: false, follow: true },
  });
}

export default function ThankYouCoursePage() {
  return (
    <ThankYouCallback
      title="Thank You!"
      buttons={[
        { label: "Talk to Us Now", href: CHATBOT_URL },
        { label: "Join Whatsapp", href: WHATSAPP_COMMUNITY_URL },
      ]}
    />
  );
}
