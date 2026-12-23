import React from "react";
import type { Metadata } from "next";
import AlumniRegistrationBanner from "@/components/alumni-registration/AlumniRegistrationBanner";
import AlumniRegistrationForm from "@/components/alumni-registration/AlumniRegistrationForm";
import { pageMetadata } from "@/services/pageSeoService";

const fallbackMetadata: Metadata = {
  title: "Alumni Registration | Counsel India",
  description:
    "Completed a Counsel India program? Register with the Counsel India Alumni Network and get listed in our community of certified learners and professionals.",
};

// SEO from Admin → Page SEO; the values above are used when nothing is saved there.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/alumni-registration", fallbackMetadata);
}

export default function AlumniRegistrationPage() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#f8fafc" }}>
      <AlumniRegistrationBanner />
      <AlumniRegistrationForm />
    </main>
  );
}
