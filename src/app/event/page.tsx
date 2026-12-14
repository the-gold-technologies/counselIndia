import React from "react";
import type { Metadata } from "next";
import EventsView from "@/components/events/EventsView";
import { pageMetadata } from "@/services/pageSeoService";
import { getEvents } from "@/services/eventService";

// Events come from Admin → Events; changes show here within a minute.
export const revalidate = 60;

const fallbackMetadata: Metadata = {
  title: "Events & Workshops | Counsel India",
  description:
    "Explore upcoming psychology events, workshops, masterclasses, and bootcamps at Counsel India.",
};

// SEO from Admin → Page SEO; the values above are used when nothing is saved there.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/event", fallbackMetadata);
}

export default async function EventsPage() {
  const events = await getEvents();
  return <EventsView events={events} />;
}
