import type { Metadata } from "next";
import AdmissionForm from "@/components/admission/AdmissionForm";
import EventsBanner from "@/components/events/EventsBanner";
import { pageMetadata } from "@/services/pageSeoService";
import { getActiveCourses } from "@/services/courseService";

// Course list comes from Admin → Courses (active ones); changes show here within a minute.
export const revalidate = 60;

// Admission form link the admissions team sends to enrolling learners; kept out of Google.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/admissionformcommon", {
    title: "Admission Form | Counsel India",
    robots: { index: false, follow: false },
  });
}

export default async function AdmissionFormCommonPage() {
  const courses = (await getActiveCourses()).map((c): [string, string] => [c.slug, c.name]);
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>
      <EventsBanner title="CI Admission Form" />
      <AdmissionForm courses={courses} />
    </main>
  );
}
