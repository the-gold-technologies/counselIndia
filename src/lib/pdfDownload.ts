import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

const PUBLIC_DIR = path.join(process.cwd(), "public");

// Uploaded PDFs (admin uploads, old S3 files) are only fetched from these hosts, so the
// download routes cannot be used to make the server request arbitrary URLs.
const ALLOWED_PDF_HOSTS = new Set([
  "res.cloudinary.com",
  "prod-s3.counselindia.com",
  "counselindiastudymaterial.s3.ap-south-1.amazonaws.com",
]);

/** A PDF in public/ (e.g. /ebook/name.pdf). Never reads outside public/. */
export function readLocalPdf(urlPath: string): Buffer | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  } catch {
    return null;
  }
  const filePath = path.resolve(PUBLIC_DIR, "." + decoded);
  if (!filePath.startsWith(PUBLIC_DIR + path.sep) || !filePath.toLowerCase().endsWith(".pdf")) {
    return null;
  }
  return fs.existsSync(filePath) ? fs.readFileSync(filePath) : null;
}

async function fetchRemotePdf(fileUrl: string): Promise<ArrayBuffer | null> {
  let url: URL;
  try {
    url = new URL(encodeURI(decodeURI(fileUrl.replace(/&amp;/g, "&"))));
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || !ALLOWED_PDF_HOSTS.has(url.hostname)) return null;
  const upstream = await fetch(url);
  const type = upstream.headers.get("content-type") || "";
  if (!upstream.ok || !(type.includes("pdf") || url.pathname.toLowerCase().endsWith(".pdf"))) {
    return null;
  }
  return upstream.arrayBuffer();
}

/** Loads a PDF from a site path (/...) or an allowed https URL. Null when not found or not allowed. */
export async function loadPdf(fileUrl: string): Promise<Buffer | ArrayBuffer | null> {
  if (fileUrl.startsWith("/") && !fileUrl.startsWith("//")) return readLocalPdf(fileUrl);
  try {
    return await fetchRemotePdf(fileUrl);
  } catch (err) {
    console.error("Failed to fetch PDF:", err);
    return null;
  }
}

export function pdfResponse(body: Buffer | ArrayBuffer, downloadFilename: string) {
  return new NextResponse(new Uint8Array(body), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${downloadFilename}"`,
      "Content-Length": String(body.byteLength),
    },
  });
}
