"use client";
import React from "react";

interface EventDetailHeroProps {
  banner: string;
  name: string;
}

export default function EventDetailHero({ banner, name }: EventDetailHeroProps) {
  return (
    <div className="tutor-course-top-info w-100 p-0 m-0 bg-white">
      <div className="event_banner w-100 p-0 m-0 overflow-hidden">
        <img
          src={banner}
          alt={name}
          className="w-100"
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "480px",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
          onError={(e) => {
            // No other event's banner as a stand-in: just leave the banner out
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
    </div>
  );
}
