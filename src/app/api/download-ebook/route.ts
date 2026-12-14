import { NextResponse } from "next/server";
import { loadPdf, pdfResponse, readLocalPdf } from "@/lib/pdfDownload";

// Used only when no PDF link is given at all: the four original e-books, chosen by name.
const FALLBACK_PDFS = {
  skills: "/ebook/news-counselling-skills-1679029895.pdf",
  career: "/ebook/news-career-in-psychology-by-apa-1679030007.pdf",
  research: "/ebook/news-how-to-write-a-research-paper-in-psychology-docx-1679029620.pdf",
  guide: "/ebook/news-counselor-learning-guide-1679030113.pdf",
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name") || "Psychology-Ebook";
    const fileUrl = searchParams.get("url");

    const cleanFilename = name
      .replace(/[^a-zA-Z0-9\s_-]/g, "")
      .trim()
      .replace(/\s+/g, "_");

    // The e-book's own PDF: a site path (/ebook/...) or an uploaded file (Admin → Ebooks)
    if (fileUrl) {
      const pdf = await loadPdf(fileUrl);
      if (pdf) return pdfResponse(pdf, `${cleanFilename}.pdf`);
      return NextResponse.json({ error: "E-book file not found" }, { status: 404 });
    }

    // No link given: pick one of the original e-books by name
    const lowerName = name.toLowerCase();
    let fallback = FALLBACK_PDFS.guide;
    if (lowerName.includes("counselling skill") || lowerName.includes("skills")) {
      fallback = FALLBACK_PDFS.skills;
    } else if (
      ["career", "apa", "option", "success", "personality", "selling", "mindset"].some((w) =>
        lowerName.includes(w)
      )
    ) {
      fallback = FALLBACK_PDFS.career;
    } else if (["research", "paper", "study"].some((w) => lowerName.includes(w))) {
      fallback = FALLBACK_PDFS.research;
    }
    const pdf = readLocalPdf(fallback);
    if (pdf) return pdfResponse(pdf, `${cleanFilename}.pdf`);

    return NextResponse.json({ error: "E-book file not found" }, { status: 404 });
  } catch (error) {
    console.error("Ebook download error:", error);
    return NextResponse.json({ error: "Failed to download e-book" }, { status: 500 });
  }
}
