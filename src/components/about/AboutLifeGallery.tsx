"use client";
import { GALAXY_GALLERY } from "./data/aboutData";
import { TESTIMONIAL_ACTIVE_02, useLegacySwiper } from "@/components/common/useLegacySwiper";

/** "Life at Counsel India": same markup and slider as the old site's galaxy section. */
export default function AboutLifeGallery() {
  useLegacySwiper(".about-galaxy .testimonial-active-02 .swiper", TESTIMONIAL_ACTIVE_02);

  return (
    <div className="testimonial-section galaxy section-padding-01 scene about-galaxy">
      <div className="container">
        <div className="section-title" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="section-title__title">
            Life at <mark>Counsel India</mark>
          </h2>
        </div>
        <div
          className="testimonial-active-02 swiper-dots-style"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <div className="swiper">
            <div className="swiper-wrapper">
              {GALAXY_GALLERY.map((src) => (
                <div className="swiper-slide" key={src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="galaxy images" />
                </div>
              ))}
            </div>
            <div className="swiper-pagination"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
