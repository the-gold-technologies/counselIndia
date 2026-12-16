"use client";
import { useState, useEffect, type ReactNode } from "react";
import { CORE_TEAM, LEGAL_TEAM } from "./data/aboutData";
import { SPEAKER_ACTIVE, useLegacySwiper } from "@/components/common/useLegacySwiper";

interface TeamMemberItem {
  id: string | number;
  name: string;
  designation: string;
  image?: string | null;
  category?: string;
  isActive?: boolean;
}

function initials(name: string) {
  return name
    .replace(/^Dr\.\s*|^Mr\.\s*/i, "")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function TeamSection({
  className,
  title,
  members,
}: {
  className: string;
  title: ReactNode;
  members: TeamMemberItem[];
}) {
  // Re-start the slider when the list changes (static fallback → Admin data)
  useLegacySwiper(`.${className} .speaker-active .swiper`, SPEAKER_ACTIVE, [
    members.map((m) => m.id).join(","),
  ]);

  return (
    <div className={`team-section section-padding-02 ${className}`}>
      <div className="container custom-container">
        <div className="row">
          <div className="col-md-12">
            <div className="section-title" data-aos="fade-up" data-aos-duration="1000">
              <h2 className="section-title__title">{title}</h2>
            </div>
          </div>
        </div>
        <div className="speaker-active swiper-dots-style">
          <div className="swiper">
            <div className="swiper-wrapper">
              {members.map((member) => (
                <div className="swiper-slide" key={member.id}>
                  <div className="speaker-item text-center">
                    <div className="speaker-item__thumbnail">
                      {member.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={member.image} alt="Speaker" width={170} height={170} />
                      ) : (
                        <div
                          style={{
                            width: "170px",
                            height: "170px",
                            borderRadius: "50%",
                            backgroundColor: "#e8f7ee",
                            color: "#07a64b",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "36px",
                            fontWeight: 700,
                            margin: "0 auto",
                            border: "3px solid #d1fae5",
                          }}
                        >
                          {initials(member.name)}
                        </div>
                      )}
                    </div>
                    <div className="speaker-item__content">
                      <h6 className="speaker-item__name">{member.name}</h6>
                      <p className="speaker-item__designation mb-0">{member.designation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * "Meet Our Core Team" and "Our Advisors & Consultants" (formerly the old page's
 * "Our Legal Team"), shown with the old About Us page's speaker slider.
 * Members come from Admin → Team; the static lists are used when the Admin API is
 * unavailable. The old page's Executive Team block is hidden there (display: none),
 * so it is not shown here either.
 */
export default function AboutTeamSlider() {
  const [coreTeam, setCoreTeam] = useState<TeamMemberItem[]>(CORE_TEAM);
  const [advisors, setAdvisors] = useState<TeamMemberItem[]>(LEGAL_TEAM);

  useEffect(() => {
    let isMounted = true;
    const adminUrl = process.env.NEXT_PUBLIC_ADMIN_API_URL;
    if (!adminUrl) return;

    fetch(`${adminUrl}/api/team`)
      .then((res) => res.json())
      .then((json) => {
        if (!isMounted || !json.success || !Array.isArray(json.data)) return;
        const all: TeamMemberItem[] = json.data.filter((m: TeamMemberItem) => m.isActive !== false);
        const core = all.filter((m) => m.category === "core");
        const advisorList = all.filter(
          (m) => m.category === "advisor" || m.category === "consultant"
        );
        if (core.length > 0) setCoreTeam(core);
        if (advisorList.length > 0) setAdvisors(advisorList);
      })
      .catch((err) => {
        console.warn("Could not load dynamic team members:", err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <TeamSection
        className="about-core-team"
        title={
          <>
            Meet <mark>Our Core Team</mark>
          </>
        }
        members={coreTeam}
      />
      <TeamSection
        className="about-advisors"
        title={
          <>
            Our <mark>Advisors &amp; Consultants</mark>
          </>
        }
        members={advisors}
      />
    </>
  );
}
