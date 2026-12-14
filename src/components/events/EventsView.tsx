"use client";
import React from "react";
import EventsBanner from "./EventsBanner";
import EventsGrid from "./EventsGrid";
import type { EventSummary } from "@/types/event";

export default function EventsView({ events }: { events: EventSummary[] }) {
  return (
    <div className="events-page-wrapper bg-white min-vh-100">
      <EventsBanner />
      <EventsGrid events={events} />
    </div>
  );
}
