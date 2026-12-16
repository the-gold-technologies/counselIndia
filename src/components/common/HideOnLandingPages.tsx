"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Standalone landing pages: on the old website these had no header, footer, floating buttons or
 * pop-up, so the site-wide parts are left out there too.
 */
export const LANDING_PAGES = ["/relationshipcounseling", "/bootcamp"];

export default function HideOnLandingPages({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname && LANDING_PAGES.includes(pathname.replace(/\/+$/, ""))) return null;
  return <>{children}</>;
}
