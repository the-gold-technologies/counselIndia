import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventDetailView from "@/components/events/detail/EventDetailView";
import { pageMetadata } from "@/services/pageSeoService";
import { getEventBySlug, getEvents } from "@/services/eventService";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Events come from Admin → Events. Pages are rebuilt within a minute of a change there;
// an event added later is built the first time someone opens it.
export const revalidate = 60;

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    return {
      title: "Event Not Found | Counsel India",
    };
  }

  // SEO from Admin → Page SEO, else the event details
  return pageMetadata(`/events/${event.slug}`, {
    title: `${event.name} | Counsel India Events`,
    description: event.about[0] || "Psychology workshop and bootcamp by Counsel India.",
  });
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return <EventDetailView event={event} />;
}
