import type { Metadata } from "next";
import { pageMetadata } from "@/services/pageSeoService";
import LeadFormCi from "@/components/leadform/LeadFormCi";

// SEO from Admin → Page SEO (/leadform_ci); kept out of Google unless changed there.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/leadform_ci", {
    title: "World of Practical Psychology Courses | Counsel India",
    description:
      "India's fastest-growing network of Counsellors and Psychologists. Fill the form and our counsellor will call you about practical psychology courses.",
    robots: { index: false, follow: true },
  });
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

// Landing page with a lead form, linked as /leadform_ci?id=<where the link was posted>
export default async function LeadFormCiPage({ searchParams }: PageProps) {
  const { id } = await searchParams;
  const formId = (Array.isArray(id) ? id[0] : id || "").trim().slice(0, 60);

  return (
    <div className="main-wrapper" style={{ backgroundColor: "#f8fafc" }}>
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <h1 style={{ fontSize: "2.2rem", fontWeight: 700, color: "#0f172a" }}>
                World of Practical Psychology Courses
              </h1>
              <p
                className="mt-3"
                style={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.8 }}
              >
                We are India&apos;s fastest-growing network of Counsellors and Psychologists. Our
                aim is to simplify your lives by bringing counseling to every household while
                simultaneously developing more skillful counsellors all over the globe.
              </p>
              <p style={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.8 }}>
                Counsel India&apos;s vision is to provide Simplified Emotional Well-being with the
                help of the latest technologies. We envision a future where everyone gets to unlock
                the full potential of their minds, using the various tools of psychology.
              </p>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <div
                className="bg-white p-4 p-md-5"
                style={{ borderRadius: 16, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)" }}
              >
                <h2 className="mb-4" style={{ fontSize: "1.4rem", fontWeight: 700 }}>
                  Fill the form below.
                </h2>
                <LeadFormCi formId={formId} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
