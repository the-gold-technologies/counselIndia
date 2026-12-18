import type { Metadata } from "next";
import { pageMetadata } from "@/services/pageSeoService";
import {
  CHATBOT_URL,
  ThankYouCallback,
  WHATSAPP_COMMUNITY_URL,
} from "@/components/common/ThankYouView";

// Shown after /admissionformcommon is submitted. The URL keeps the old site's spelling.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/thank-you-for-addmission", {
    title: "Admission Form Submitted | Counsel India",
    robots: { index: false, follow: false },
  });
}

export default function ThankYouForAdmissionPage() {
  return (
    <ThankYouCallback
      title="Thank You!"
      message={
        <>
          Your admission form has been submitted successfully. Welcome to Counsel India!
          <br />
          Our admissions team will review your details and documents and confirm your admission
          shortly. Your academic counsellor will then share your batch details and next steps.
          <br />
          If we need anything more from you, we will contact you on the phone number or email you
          entered in the form.
        </>
      }
      buttons={[
        { label: "Talk to Us Now", href: CHATBOT_URL },
        { label: "Join Whatsapp", href: WHATSAPP_COMMUNITY_URL },
      ]}
    />
  );
}
