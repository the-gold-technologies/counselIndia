import UtmTracker from "@/components/common/UtmTracker";
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import FloatingContactButtons from "@/components/FloatingContactButtons";
import AutoCampaignPopup from "@/components/common/AutoCampaignPopup";
import HideOnLandingPages from "@/components/common/HideOnLandingPages";
import Script from "next/script";
import { getSiteSettings } from "@/services/settingsService";
import { defaultMetadata } from "@/services/pageSeoService";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const favicon = settings.favicon || "/common/favicon.png";
  // Site-wide defaults from Admin → Page SEO; each page overrides them with its own SEO.
  return defaultMetadata({
    title: "Counsel India - Online Psychology Courses & Therapy",
    description:
      "Counsel India is the best place for Online psychology & psychology therapist. Get an internship in psychology from a top psychologist in India and a career as a psychologist in India.",
    icons: {
      icon: [{ url: favicon }, { url: "/common/favicon.png", type: "image/png" }],
      shortcut: favicon,
      apple: favicon,
    },
  });
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const favicon = settings.favicon || "/common/favicon.png";
  return (
    <html lang="en" className="no-js">
      <head>
        <link rel="icon" href={favicon} />
        <link rel="shortcut icon" href={favicon} />
        <link rel="apple-touch-icon" href={favicon} />
        <link rel="stylesheet" href="/common/css/vendor/fontawesome-all.min.css" />
        <link rel="stylesheet" href="/common/css/vendor/edumall-icon.css" />
        <link rel="stylesheet" href="/common/css/vendor/bootstrap.min.css" />

        <link rel="stylesheet" href="/common/css/plugins/aos.css" />
        <link rel="stylesheet" href="/common/css/plugins/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/common/css/plugins/perfect-scrollbar.css" />
        <link rel="stylesheet" href="/common/css/plugins/jquery.powertip.min.css" />
        <link rel="stylesheet" href="/common/css/plugins/glightbox.min.css" />
        <link rel="stylesheet" href="/common/css/plugins/flatpickr.min.css" />
        <link rel="stylesheet" href="/common/css/plugins/ion.rangeSlider.min.css" />
        <link rel="stylesheet" href="/common/css/plugins/select2.min.css" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/16.0.8/css/intlTelInput.css"
        />

        <link rel="stylesheet" href="/common/css/style.css" />
        <link rel="stylesheet" href="/common/css/style2.css" />
        <link rel="stylesheet" href="/common/css/user.min.css" />
      </head>
      <body>
        <HideOnLandingPages>
          <Header />
        </HideOnLandingPages>
        {children}
        <HideOnLandingPages>
          <Footer />
          <MobileBottomNav />
          <FloatingContactButtons />
        </HideOnLandingPages>
        <UtmTracker />
        <HideOnLandingPages>
          <AutoCampaignPopup />
        </HideOnLandingPages>

        <Script src="https://code.jquery.com/jquery-3.6.0.min.js" strategy="beforeInteractive" />
        <Script src="/common/swiper-bundle-min.js" strategy="lazyOnload" />
        <Script src="/common/aos.js" strategy="lazyOnload" />
        <Script src="/common/glightbox-min.js" strategy="lazyOnload" />
        <Script src="/common/perfect-scrollbar-min.js" strategy="lazyOnload" />
        <Script src="/common/jquery-powertip-min.js" strategy="lazyOnload" />
        <Script src="/common/flatpickr.js" strategy="lazyOnload" />
        <Script src="/common/parallax.js" strategy="lazyOnload" />
        <Script src="/common/masonry-pkgd-min.js" strategy="lazyOnload" />
        <Script src="/common/nice-select-min.js" strategy="lazyOnload" />
        <Script src="/common/imagesloaded-pkgd-min.js" strategy="lazyOnload" />
        <Script src="/common/jquery-sticky-kit-min.js" strategy="lazyOnload" />
        <Script src="/common/select2-min.js" strategy="lazyOnload" />
        <Script src="/common/range-slider.js" strategy="lazyOnload" />
        <Script src="/common/main.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
