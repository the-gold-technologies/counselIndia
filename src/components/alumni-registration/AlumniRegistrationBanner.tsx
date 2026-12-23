import React from "react";

const ring = (style: React.CSSProperties): React.CSSProperties => ({
  position: "absolute",
  borderRadius: "50%",
  border: "1px solid rgba(7, 166, 75, 0.32)",
  zIndex: 0,
  pointerEvents: "none",
  ...style,
});

// Same banner as Mentor Registration, with the alumni title
export default function AlumniRegistrationBanner() {
  return (
    <div
      className="page-banner bg-color-04 position-relative overflow-hidden w-100"
      style={{
        backgroundColor: "#f5fbf7",
        position: "relative",
        zIndex: 1,
        borderBottom: "1px solid #eef5f0",
      }}
    >
      <div
        className="page-banner__wrapper position-relative"
        style={{ paddingTop: "38px", paddingBottom: "38px" }}
      >
        <div style={ring({ width: 200, height: 200, left: -70, bottom: -110 })} />
        <div style={ring({ width: 140, height: 140, right: "17%", top: -45 })} />
        <div style={ring({ width: 280, height: 280, right: -40, bottom: -140 })} />

        <div className="container custom-container position-relative z-1">
          <div className="page-banner__caption-02">
            <h1
              className="page-banner__main-title-02 m-0"
              style={{
                fontSize: "clamp(30px, 3.8vw, 40px)",
                fontWeight: 700,
                fontFamily: "Georgia, 'Playfair Display', 'Times New Roman', serif",
                color: "#07a64b",
                lineHeight: "1.2",
              }}
            >
              Alumni Registration
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}
