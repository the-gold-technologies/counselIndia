import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Counsel India",
  description:
    "The page you are looking for could not be found. Explore Counsel India's psychology courses, counsellors network, and mental health resources.",
};

const QUICK_LINKS = [
  {
    title: "All Courses",
    description: "Explore practical psychology & counselling programs.",
    href: "/all-courses-list",
    icon: "fas fa-graduation-cap",
    cta: "Browse Courses",
  },
  {
    title: "Counsellors Network",
    description: "Connect with verified psychologists & therapists.",
    href: "/counsellors-network",
    icon: "fas fa-user-md",
    cta: "Find a Counsellor",
  },
  {
    title: "Mental Health Tests",
    description: "Take a quick emotional wellbeing assessment.",
    href: "/mentalhealthtest",
    icon: "fas fa-brain",
    cta: "Take Assessment",
  },
  {
    title: "Contact Us",
    description: "Have questions? Reach out to our support team.",
    href: "/contact-us",
    icon: "fas fa-headset",
    cta: "Get Support",
  },
];

export default function NotFound() {
  return (
    <div className="main-wrapper" style={{ backgroundColor: "#ffffff" }}>
      <style>{`
        .ci-404-section {
          position: relative;
          overflow: hidden;
          padding: 72px 0 88px;
          background:
            radial-gradient(circle at 50% 18%, rgba(7, 166, 75, 0.08) 0%, rgba(255, 255, 255, 0) 55%),
            linear-gradient(180deg, #ffffff 0%, #f6fbf8 100%);
        }
        .ci-404-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 18px;
          border-radius: 999px;
          background: #e9f8ef;
          border: 1px solid #bfead0;
          color: #07a64b;
          font-family: "Poppins", sans-serif;
          font-size: 12.5px;
          font-weight: 600;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }
        .ci-404-display {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .ci-404-digit {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(72px, 10vw, 112px);
          font-weight: 800;
          line-height: 0.95;
          color: #07a64b;
          text-shadow: 0 10px 28px rgba(7, 166, 75, 0.16);
          user-select: none;
        }
        .ci-404-orbit {
          width: clamp(68px, 8.5vw, 94px);
          height: clamp(68px, 8.5vw, 94px);
          border-radius: 50%;
          background: linear-gradient(135deg, #07a64b 0%, #05823a 100%);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-size: clamp(28px, 3.6vw, 38px);
          box-shadow: 0 14px 32px rgba(7, 166, 75, 0.25), 0 0 0 10px rgba(7, 166, 75, 0.09);
        }
        .ci-404-title {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(26px, 3.4vw, 38px);
          font-weight: 700;
          color: #232937;
          line-height: 1.3;
          margin-bottom: 14px;
        }
        .ci-404-title mark {
          position: relative;
          z-index: 0;
          padding: 0 4px 12px;
          color: #07a64b !important;
          background-color: transparent !important;
          display: inline-block;
        }
        .ci-404-title mark::after {
          content: "";
          position: absolute;
          width: 96px;
          height: 12px;
          bottom: 0;
          left: 50%;
          z-index: -1;
          transform: translateX(-50%);
          background-color: #07a64b;
          mask-repeat: no-repeat;
          mask-size: contain;
          mask-image: url("/common/headline-curve-02.svg");
          -webkit-mask-repeat: no-repeat;
          -webkit-mask-size: contain;
          -webkit-mask-image: url("/common/headline-curve-02.svg");
        }
        .ci-404-desc {
          font-family: "Poppins", sans-serif;
          font-size: 15.5px;
          line-height: 1.75;
          color: #5b6472;
          max-width: 580px;
          margin: 0 auto 30px;
        }
        .ci-404-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          margin-bottom: 54px;
        }
        .ci-404-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background-color: #07a64b;
          color: #ffffff !important;
          border: 2px solid #07a64b;
          border-radius: 8px;
          padding: 13px 28px;
          font-family: "Poppins", sans-serif;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.25s ease;
          box-shadow: 0 8px 20px rgba(7, 166, 75, 0.24);
        }
        .ci-404-btn-primary:hover {
          background-color: #058a3e;
          border-color: #058a3e;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(7, 166, 75, 0.3);
        }
        .ci-404-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background-color: #ffffff;
          color: #07a64b !important;
          border: 2px solid #bfead0;
          border-radius: 8px;
          padding: 13px 28px;
          font-family: "Poppins", sans-serif;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.25s ease;
          box-shadow: 0 4px 12px rgba(18, 28, 45, 0.04);
        }
        .ci-404-btn-outline:hover {
          background-color: #e9f8ef;
          border-color: #07a64b;
          transform: translateY(-2px);
        }
        .ci-404-links-wrap {
          max-width: 1080px;
          margin: 0 auto;
        }
        .ci-404-links-label {
          font-family: "Poppins", sans-serif;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: #8a94a6;
          text-align: center;
          margin-bottom: 20px;
        }
        .ci-404-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 24px 22px 20px;
          border-radius: 14px;
          background: #ffffff;
          border: 1px solid #e8edf2;
          box-shadow: 0 6px 22px rgba(18, 28, 45, 0.04);
          text-decoration: none;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          text-align: left;
        }
        .ci-404-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(7, 166, 75, 0.12);
          border-color: #07a64b;
        }
        .ci-404-card-icon {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: #e9f8ef;
          color: #07a64b;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 19px;
          margin-bottom: 16px;
          transition: background-color 0.25s ease, color 0.25s ease;
        }
        .ci-404-card:hover .ci-404-card-icon {
          background: #07a64b;
          color: #ffffff;
        }
        .ci-404-card-title {
          font-family: "Poppins", sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #232937;
          margin-bottom: 6px;
        }
        .ci-404-card-desc {
          font-family: "Poppins", sans-serif;
          font-size: 13.5px;
          line-height: 1.55;
          color: #6c757d;
          margin-bottom: 14px;
          flex-grow: 1;
        }
        .ci-404-card-cta {
          font-family: "Poppins", sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: #07a64b;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .ci-404-card:hover .ci-404-card-cta i {
          transform: translateX(3px);
        }
        .ci-404-card-cta i {
          transition: transform 0.2s ease;
          font-size: 11px;
        }
      `}</style>

      <section className="ci-404-section">
        <img
          src="/common/edumall-shape-01.png"
          alt=""
          aria-hidden="true"
          className="position-absolute d-none d-lg-block"
          style={{
            top: "32px",
            right: "48px",
            width: "130px",
            height: "auto",
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />
        <img
          src="/common/edumall-shape-grid-dots.png"
          alt=""
          aria-hidden="true"
          className="position-absolute d-none d-lg-block"
          style={{
            bottom: "24px",
            left: "36px",
            width: "210px",
            height: "auto",
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />

        <div className="container custom-container position-relative" style={{ zIndex: 1 }}>
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="ci-404-pill">
                <i className="fas fa-compass"></i>
                <span>Page Not Found • 404</span>
              </div>

              <div className="ci-404-display" aria-label="404">
                <span className="ci-404-digit">4</span>
                <span className="ci-404-orbit" aria-hidden="true">
                  <i className="fas fa-brain"></i>
                </span>
                <span className="ci-404-digit">4</span>
              </div>

              <h1 className="ci-404-title">
                Oops! This Page Could Not Be <mark>Found</mark>
              </h1>

              <p className="ci-404-desc">
                It looks like the page you are looking for has moved, been renamed, or doesn&apos;t
                exist. Let&apos;s guide you back to your psychology learning and mental wellbeing
                journey.
              </p>

              <div className="ci-404-actions">
                <Link href="/" className="ci-404-btn-primary">
                  <i className="fas fa-home"></i>
                  <span>Back to Home</span>
                </Link>
                <Link href="/all-courses-list" className="ci-404-btn-outline">
                  <i className="fas fa-graduation-cap"></i>
                  <span>Explore All Courses</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="ci-404-links-wrap">
            <div className="ci-404-links-label">Popular Destinations</div>
            <div className="row g-4">
              {QUICK_LINKS.map((item) => (
                <div key={item.href} className="col-lg-3 col-md-6 col-12">
                  <Link href={item.href} className="ci-404-card">
                    <div className="ci-404-card-icon">
                      <i className={item.icon}></i>
                    </div>
                    <h3 className="ci-404-card-title">{item.title}</h3>
                    <p className="ci-404-card-desc">{item.description}</p>
                    <span className="ci-404-card-cta">
                      <span>{item.cta}</span>
                      <i className="fas fa-arrow-right"></i>
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
