"use client";
import { useState } from "react";
import EbookAnimatedBackground from "./EbookAnimatedBackground";
import EbookBanner from "./EbookBanner";
import EbookCard, { EbookItem } from "./EbookCard";
import EbookDownloadModal from "./EbookDownloadModal";

/** The /ebook page body: heading, e-book grid and the lead form that opens before a download. */
export default function EbookLibrary({ ebooks }: { ebooks: EbookItem[] }) {
  const [selectedEbook, setSelectedEbook] = useState<EbookItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenDownload = (ebook: EbookItem) => {
    setSelectedEbook(ebook);
    setIsModalOpen(true);
  };

  return (
    <>
      {/* 1. Floating animated background particles */}
      <EbookAnimatedBackground />

      {/* 2. Page content (transparent, z-index 1 so the background shows through) */}
      <div
        className="main-wrapper position-relative"
        style={{
          backgroundColor: "transparent",
          position: "relative",
          zIndex: 1,
        }}
      >
        <EbookBanner />

        {/* E-book library grid (Admin → Ebooks) */}
        <div className="section-padding-01" style={{ padding: "0 0 40px" }}>
          <div className="container">
            {ebooks.length === 0 ? (
              <p style={{ textAlign: "center", color: "#6b7280", padding: "40px 0" }}>
                E-books are being updated. Please check back in a little while.
              </p>
            ) : (
              <div className="row g-4">
                {ebooks.map((ebook) => (
                  <div key={ebook.id} className="col-xl-4 col-md-6">
                    <EbookCard ebook={ebook} onDownload={handleOpenDownload} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lead form modal, outside main-wrapper so it overlays the whole page */}
      <EbookDownloadModal
        ebook={selectedEbook}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
