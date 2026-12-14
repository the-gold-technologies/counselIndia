import { NextResponse } from "next/server";
import { loadPdf, pdfResponse } from "@/lib/pdfDownload";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name") || "Course_Brochure";
    let fileUrl = searchParams.get("url");

    const cleanFilename = name
      .replace(/[^a-zA-Z0-9\s_-]/g, "")
      .trim()
      .replace(/\s+/g, "_");

    const type = searchParams.get("type");
    const customFilename = searchParams.get("filename");
    const downloadFilename = customFilename
      ? customFilename.endsWith(".pdf")
        ? customFilename
        : `${customFilename}.pdf`
      : type === "newsletter"
        ? `${cleanFilename}.pdf`
        : `${cleanFilename}_Brochure.pdf`;

    // 1. If fileUrl was not provided in the request, look up the course brochure dynamically from the CMS Admin API
    if (!fileUrl && name) {
      try {
        const adminUrl = process.env.NEXT_PUBLIC_ADMIN_API_URL;
        if (adminUrl) {
          const res = await fetch(
            `${adminUrl}/api/courses?search=${encodeURIComponent(name)}&limit=1`,
            { next: { revalidate: 60 } }
          );
          if (res.ok) {
            const json = await res.json();
            const courseList = json.courses || json.data || [];
            if (Array.isArray(courseList) && courseList.length > 0 && courseList[0]?.brochure) {
              fileUrl = courseList[0].brochure;
            }
          }
        }
      } catch (err) {
        console.warn("Could not query dynamic course brochure from CMS API:", err);
      }
    }

    // 2. The PDF itself: a newsletter on the site (/newsletter/...) or the course's brochure
    // uploaded in Admin → Courses. If it cannot be loaded, say so: never send a different file.
    if (fileUrl) {
      const pdf = await loadPdf(fileUrl);
      if (pdf) return pdfResponse(pdf, downloadFilename);
    }

    return NextResponse.json(
      { error: type === "newsletter" ? "Newsletter file not found" : "Brochure not found" },
      { status: 404 }
    );
  } catch (error) {
    console.error("Error in /api/download-brochure:", error);
    return NextResponse.json(
      { error: "Internal server error downloading brochure" },
      { status: 500 }
    );
  }
}
