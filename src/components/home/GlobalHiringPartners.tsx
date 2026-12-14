"use client";
import React from "react";
import Link from "next/link";

export default function GlobalHiringPartners() {
  const hiringPartners = [
    {
      id: 1,
      href: "/hiring-partner/minds",
      image: "/home/screenshot-2024-07-13-at-11-01-14-am-1720849487.png",
      alt: "Minds",
    },
    {
      id: 2,
      href: "/hiring-partner/iexplain-education-pvt-ltd",
      image: "/home/news-explain-1691568875.png",
      alt: "IExplain Education",
    },
    {
      id: 3,
      href: "/hiring-partner/find-hope",
      image: "/home/news-hope-1691568818.png",
      alt: "Find Hope",
    },
    {
      id: 4,
      href: "/hiring-partner/manav-foundation",
      image: "/home/news-mf-logo-jpg-1-1706359165.jpg",
      alt: "Manav Foundation",
    },
    {
      id: 5,
      href: "/hiring-partner/shining-youth-foundation",
      image: "/home/news-syf-logo-copy-1703745072.jpg",
      alt: "Shining Youth Foundation",
    },
    {
      id: 6,
      href: "/hiring-partner/firstvite-e-learning-pvt-ltd",
      image: "/home/news-whatsapp-image-2023-07-31-at-11-45-32-am-removebg-preview-1690784289.png",
      alt: "Firstvite E-Learning",
    },
    {
      id: 7,
      href: "/hiring-partner/adventure-flight-education-private-limited",
      image: "/home/news-news-logo2-1689053141-1708927422-1715323913.png",
      alt: "Adventure Flight Education",
    },
    {
      id: 8,
      href: "/hiring-partner/my-career-pathshala",
      image: "/home/news-my-career-pathshala-1-1686290177-1715326236.jpg",
      alt: "My Career Pathshala",
    },
    {
      id: 9,
      href: "/hiring-partner/uk-international-beauty-school",
      image: "/home/news-uk-international-beauty-school-1690778864.jpg",
      alt: "UK International Beauty School",
    },
    {
      id: 10,
      href: "/hiring-partner/saadhak-foundation",
      image: "/home/news-black-logo-1706359212.png",
      alt: "Saadhak Foundation",
    },
    {
      id: 11,
      href: "/hiring-partner/pehchaan",
      image: "/home/news-pehchaan-1-1707722290.png",
      alt: "Pehchaan",
    },
    {
      id: 12,
      href: "/hiring-partner/educlouds",
      image: "/home/news-logo-educlouds-1-1707722328-1715324005.png",
      alt: "Educlouds",
    },
    {
      id: 13,
      href: "/hiring-partner/the-peace-lab",
      image: "/home/news-the-peace-lab-1690778780.webp",
      alt: "The Peace Lab",
    },
    {
      id: 14,
      href: "/hiring-partner/traident-brains-pvt-ltd",
      image: "/home/news-cropped-traident-logo-illustration-2-1-1689053556-1715324116.png",
      alt: "Traident Brains",
    },
    {
      id: 15,
      href: "/hiring-partner/the-mind-and-wellness-clinic",
      image: "/home/news-the-mind-and-wellness-clinic-1703744904-1715325965.png",
      alt: "The Mind and Wellness Clinic",
    },
    {
      id: 16,
      href: "/hiring-partner/educounsoullers",
      image: "/home/news-educounsellors-1690780582-1715322524.jpg",
      alt: "Educounsellors",
    },
    {
      id: 17,
      href: "/hiring-partner/jan-elaaj",
      image: "/home/news-jain-1702555646-1715326139.png",
      alt: "Jan Elaaj",
    },
    {
      id: 18,
      href: "/hiring-partner/safal-teaching-training",
      image: "/home/news-safal-1691568529.png",
      alt: "Safal Teaching Training",
    },
    {
      id: 19,
      href: "/hiring-partner/unique-consulting-services",
      image: "/home/news-whatsapp-image-2023-07-31-at-11-37-18-am-removebg-preview-1690783719.png",
      alt: "Unique Consulting Services",
    },
    {
      id: 20,
      href: "/hiring-partner/jagatmitra-foundation",
      image: "/home/news-jagatmitra-foundation-1702555785.png",
      alt: "Jagatmitra Foundation",
    },
  ];

  // Triplicate array for smooth infinite continuous scrolling
  const marqueePartners = [...hiringPartners, ...hiringPartners, ...hiringPartners];

  return (
    <div id="hiring-partners" className="partners-seaction section-padding-02 bg-white py-5">
      <div className="container custom-container">
        <div className="row mb-4">
          <div className="col-sm-12">
            {/* Section Title Start */}
            <div className="section-title">
              <h2 className="section-title__title font-size-36 fw-bold">
                Our Global Hiring Partner <mark>Network</mark>
              </h2>
            </div>
            {/* Section Title End */}
          </div>
        </div>

        {/* Infinite Marquee Slider Container - Inside Container */}
        <div className="hiring-marquee-container position-relative w-100 overflow-hidden py-2">
          <div className="hiring-marquee-track d-flex align-items-center gap-4">
            {marqueePartners.map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="hiring-marquee-item flex-shrink-0"
                style={{
                  width: "141px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "transform 0.3s ease",
                }}
              >
                <Link
                  href={partner.href}
                  className="text-decoration-none d-flex align-items-center justify-content-center w-100 h-100"
                >
                  <img
                    src={partner.image}
                    alt={partner.alt}
                    style={{
                      width: "141px",
                      height: "auto",
                      maxHeight: "80px",
                      objectFit: "contain",
                      display: "block",
                      transition: "transform 0.3s ease",
                    }}
                    className="hover-scale"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .hiring-marquee-container {
          mask-image: linear-gradient(to right, transparent, black 3%, black 97%, transparent);
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 3%,
            black 97%,
            transparent
          );
        }

        .hiring-marquee-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: hiring-scroll 38s linear infinite;
        }

        .hiring-marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes hiring-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }

        .hiring-marquee-item:hover {
          transform: scale(1.08);
        }
      `}</style>
    </div>
  );
}
