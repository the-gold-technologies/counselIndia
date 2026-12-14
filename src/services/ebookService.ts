import { fetchFromAdmin } from "./apiClient";
import type { EbookItem } from "@/components/ebook/EbookCard";

interface DbEbook {
  id: string;
  name: string;
  slug: string;
  image: string;
  downloadUrl: string;
  category?: string | null;
}

/** Active e-books from Admin → Ebooks, in their display order. Empty list if the admin is down. */
export async function getEbooks(): Promise<EbookItem[]> {
  try {
    const res = await fetchFromAdmin<DbEbook[]>("/api/ebooks", { next: { revalidate: 60 } });
    if (!res.success || !Array.isArray(res.data)) return [];
    return res.data.map((e) => ({
      id: e.id,
      name: e.name,
      image: e.image,
      downloadUrl: e.downloadUrl,
      category: e.category || undefined,
    }));
  } catch (err) {
    console.warn("Could not load ebooks from admin:", err);
    return [];
  }
}
