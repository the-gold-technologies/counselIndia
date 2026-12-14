import EbookLibrary from "@/components/ebook/EbookLibrary";
import { getEbooks } from "@/services/ebookService";

// E-books come from Admin → Ebooks; changes show on the site within a minute.
export const revalidate = 60;

export default async function EbookPage() {
  const ebooks = await getEbooks();
  return <EbookLibrary ebooks={ebooks} />;
}
