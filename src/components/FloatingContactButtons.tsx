"use client";
import React from "react";
import Link from "next/link";

export default function FloatingContactButtons() {
  const whatsappTarget = "918448519298";

  return (
    <>
      {/* Left Floating WhatsApp Support Button */}
      <div className="dropup">
        <a
          href={`https://api.whatsapp.com/send?phone=${whatsappTarget}&text=Hi.`}
          target="_blank"
          rel="noreferrer"
          className="dropup-btn"
          aria-label="WhatsApp Support (+91 84485 19298)"
        >
          <i
            className="fab fa-whatsapp"
            aria-hidden="true"
            style={{ fontSize: "30px", lineHeight: 1 }}
          />
        </a>
      </div>

      {/* Right Floating Customer Support Button */}
      <div className="support-wrapper">
        <Link href="/support" className="support-btn" aria-label="Customer Support">
          <img
            src="/common/customer-support-1729317867.png"
            alt="Support chat"
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </Link>
      </div>

      <style jsx>{`
        .dropup {
          position: fixed;
          bottom: 29px;
          left: 40px;
          display: inline-block;
          z-index: 1000;
        }

        .support-wrapper {
          position: fixed;
          bottom: 29px;
          right: 40px;
          display: inline-block;
          z-index: 1000;
        }

        .dropup-btn,
        .support-wrapper :global(.support-btn) {
          width: 60px;
          height: 60px;
          background-color: #25d366;
          color: #fff;
          border: none;
          border-radius: 50%;
          overflow: hidden;
          text-align: center;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .dropup-btn:hover,
        .support-wrapper :global(.support-btn):hover {
          transform: scale(1.08);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
          color: #fff;
        }

        @media (max-width: 768px) {
          .dropup {
            bottom: 85px;
            left: 15px;
          }

          .support-wrapper {
            bottom: 85px;
            right: 15px;
          }

          .dropup-btn,
          .support-wrapper :global(.support-btn) {
            width: 48px;
            height: 48px;
          }

          .dropup-btn i {
            font-size: 24px !important;
          }
        }
      `}</style>
    </>
  );
}
