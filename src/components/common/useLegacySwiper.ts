"use client";
import { useEffect } from "react";

/** Swiper settings copied from the old site's main.js. */
export const TESTIMONIAL_ACTIVE_02 = {
  slidesPerView: 3,
  spaceBetween: 30,
  speed: 1000,
  loop: true,
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1200: { slidesPerView: 3 },
  },
  autoplay: { delay: 2000 },
};

export const SPEAKER_ACTIVE = {
  slidesPerView: 5,
  spaceBetween: 30,
  speed: 1000,
  loop: true,
  breakpoints: {
    0: { slidesPerView: 2 },
    576: { slidesPerView: 3 },
    768: { slidesPerView: 3 },
    992: { slidesPerView: 4 },
    1200: { slidesPerView: 5 },
  },
  autoplay: { delay: 2000 },
};

export const PARTNERS_ACTIVE = {
  spaceBetween: 30,
  speed: 4500,
  loop: true,
  freeMode: true,
  slidesPerView: "auto",
  autoplay: { delay: 0.5, disableOnInteraction: false },
  breakpoints: {
    0: { slidesPerView: 3 },
    576: { slidesPerView: 4 },
    768: { slidesPerView: 5 },
    992: { slidesPerView: 6 },
    1200: { slidesPerView: 7 },
  },
};

/**
 * Starts a Swiper (the global one the layout loads) on `selector` once it is available,
 * and again whenever `deps` change (e.g. after slides arrive from the Admin API).
 */
export function useLegacySwiper(selector: string, options: object, deps: unknown[] = []) {
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let swiper: any = null;
    let tries = 0;
    const timer = setInterval(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const Swiper = (window as any).Swiper;
      if (Swiper && document.querySelector(selector)) {
        clearInterval(timer);
        swiper = new Swiper(selector, options);
      } else if (++tries > 50) {
        clearInterval(timer);
      }
    }, 200);
    return () => {
      clearInterval(timer);
      if (swiper?.destroy) swiper.destroy(true, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
