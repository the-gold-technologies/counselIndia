"use client";
import React, { useState } from "react";
import Link from "next/link";
import { CounselorItem } from "@/types/counselor";

interface CardProps {
  counselor: CounselorItem;
  onBookSession: (counselor: CounselorItem) => void;
}

/**
 * Counsellor card. Uses the same markup and CSS classes (personal-card, card-up,
 * available-info …) as the old counselindia.com counsellors list, so it looks the same.
 */
export default function CounsellorCard({ counselor, onBookSession }: CardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const slug =
    counselor.slug ||
    `${counselor.name}-${counselor.designation || "counselling-psychologist"}-${counselor.id}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  return (
    <div className="col-md-4 mb-5">
      <div className="card personal-card" style={{ boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.3)" }}>
        <div className="card-up aqua-gradient"></div>
        <div className="avatar mx-auto white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={counselor.image || "/counsellors-network/avatar-placeholder.jpg"}
            className="rounded-circle img-fluid"
            alt="counsellor image"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/counsellors-network/avatar-placeholder.jpg";
            }}
          />
        </div>
        <div className="course-header__badge">
          <span className="free">Available</span>
        </div>
        <div className="course-header__badge bookmark-2">
          <span
            className="bg-color-12 bookmark-1"
            role="button"
            title="Bookmark"
            style={{ cursor: "pointer" }}
            onClick={() => setIsBookmarked(!isBookmarked)}
          >
            <i className={isBookmarked ? "fas fa-bookmark" : "far fa-bookmark"}></i>
          </span>
        </div>
        <div className="card-body text-left pt-1 pb-0">
          <h4 className="card-title font-weight-bold mb-0">{counselor.name}</h4>
          {counselor.designation && (
            <p className="mb-0 primary-text-color fw-bold-500">{counselor.designation}</p>
          )}
          <div className="instructor-item-02__rating justify-content-start mt-0">
            <div className="rating-star">
              <div className="rating-label" style={{ width: "80%" }}></div>
            </div>
          </div>
          <ul className="available-info">
            <li>
              <i className="fad fa-graduation-cap"></i> {counselor.experience}
            </li>
            <li>
              <i className="fas fa-globe"></i> {counselor.language}
            </li>
            <li>
              <strong>
                <i className="fad fa-rupee-sign"></i> {counselor.fees}
              </strong>
            </li>
            <li>
              <i className="fas fa-map-marker-alt"></i> {counselor.location}
            </li>
          </ul>
          <div className="d-flex justify-content-around">
            <Link href={`/counsellors-details/${slug}`} className="btn btn-light btn-hover-dark">
              View Profile
            </Link>
            <button
              type="button"
              className="btn btn-primary btn-hover-primary"
              onClick={() => onBookSession(counselor)}
            >
              Book a session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
