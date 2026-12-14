"use client";
import React from "react";

interface Props {
  logos?: string[];
}

export default function CoursePartners({ logos }: Props) {
  const defaultPartners = [
    { name: "Accenture", logo: "/course/partner13.jpg" },
    { name: "Amity University", logo: "/course/partner12.jpg" },
    { name: "Teach For India", logo: "/course/partner11.jpg" },
    { name: "Chandigarh University", logo: "/course/partner10.jpg" },
    { name: "Shivaji Hospital", logo: "/course/partner9.jpg" },
    { name: "DPS", logo: "/course/partner1.jpg" },
    { name: "London Kids", logo: "/course/partner2.jpg" },
    { name: "Drishti IAS", logo: "/course/partner3.jpg" },
    { name: "Zoom", logo: "/course/partner4.jpg" },
    { name: "Cognizavest", logo: "/course/partner5.jpg" },
    { name: "Cambridge School", logo: "/course/partner6.jpg" },
    { name: "Byjus", logo: "/course/partner7.jpg" },
    { name: "Partner 8", logo: "/course/partner8.jpg" },
  ];

  const listToUse =
    logos && logos.length > 0
      ? logos.map((url, i) => ({ name: `Partner ${i + 1}`, logo: url }))
      : defaultPartners;

  // Double the list for seamless infinite marquee loop
  const allPartners = [...listToUse, ...listToUse];

  return (
    <section
      style={{
        padding: "45px 0 55px",
        backgroundColor: "#ffffff",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        className="container custom-container"
        style={{ maxWidth: "1170px", margin: "0 auto", padding: "0 16px" }}
      >
        <h3
          style={{
            margin: "0 0 32px",
            fontSize: "24px",
            fontWeight: 700,
            color: "#1c2d3a",
            lineHeight: "1.3",
          }}
        >
          Our Learners Work At
        </h3>

        {/* Marquee slider placed inside the exact container padding */}
        <div
          style={{
            width: "100%",
            overflow: "hidden",
            position: "relative",
          }}
          className="partner-marquee-container"
        >
          <div className="partner-marquee-track">
            {allPartners.map((p, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "85px",
                  flexShrink: 0,
                }}
              >
                <img
                  src={p.logo}
                  alt={p.name}
                  style={{
                    maxHeight: "72px",
                    maxWidth: "180px",
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
