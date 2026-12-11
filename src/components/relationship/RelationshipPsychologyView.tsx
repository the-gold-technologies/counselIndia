"use client";
import React, { useEffect, useState } from "react";

/**
 * Relationship Psychology growth course — the old website's /relationshipcounseling page,
 * rebuilt with the same markup and classes (styles from /assets/css/style.css), so it looks the
 * same. Empty <p></p> elements are kept where the old HTML produced them (they add spacing).
 */

const ENROLL_URL =
  "https://qcmiv.courses.store/636954?utm_source%3Dother%26utm_medium%3Dtutor-course-referral%26utm_campaign%3Dcourse-overview-webapp";

const TAKEAWAYS: { icon: string; title: string; extraP?: boolean }[] = [
  { icon: "fal fa-users-class", title: "Resolve Conflicts Without Losing the Love " },
  { icon: "fal fa-tv-alt", title: "Balance Traditional Values with Modern Relationship Needs " },
  {
    icon: "fal fa-user-headset",
    title: "Overcome Relationship Anxiety and Trust Issues ",
    extraP: true,
  },
  { icon: "fal fa-shield-check", title: "Make Long-Distance Relationships Work " },
  { icon: "fal fa-users-class", title: " Strengthen Your Marriage Post-Wedding " },
  { icon: "fal fa-tv-alt", title: "Recognize and Address Unhealthy Patterns " },
  { icon: "fal fa-user-headset", title: " Practical Exercises and Real-Life Scenarios" },
];

const MODULES: { title: string; topics: string[]; col: string }[] = [
  {
    title: "Building Strong Foundations",
    topics: [
      "The Real Deal: Love or Just FOMO?",
      "Trust 101: The Unshakeable Pillar",
      "Case Studies",
      "Rebuilding Process",
    ],
    col: "col-xl-3 col-lg-4 col-sm-6",
  },
  {
    title: "Breaking Free from the Comfort Zone",
    topics: [
      "The Silent Drift",
      "Keeping the Spark Alive",
      "Case Studies",
      "The Art of Appreciation: Small Acts, Big Impact",
    ],
    col: "col-xl-3 col-lg-4 col-sm-6",
  },
  {
    title: " Mastering Communication & Conflict Resolution ",
    topics: [
      "Listen, Don’t Just Hear",
      "Healthy Fights: Disagreeing Without Damage ",
      "Case Studies",
      'The "Cool-Off and Communicate" Method',
    ],
    col: "col-xl-3 col-lg-4 col-sm-6",
  },
  {
    title: "The Money Talk",
    topics: [
      "Financial Harmony: Love and Money ",
      "Breaking the Taboo of Money Conversations",
      "Case Studies",
    ],
    col: "col-xl-3 col-lg-4 col-sm-6",
  },
  {
    title: "Intimacy and Emotional Connection",
    topics: [
      "Keeping the Flame Alive ",
      "Beyond the Physical: Emotional Intimacy Matters ",
      "Emotional Intimacy",
    ],
    col: "col-xl-3 col-lg-4 col-sm-6",
  },
  {
    title: " Managing Modern Relationship Challenges ",
    topics: [
      "Jealousy: The Green-Eyed Monster ",
      "Dividing Duties Without Drama ",
      "Career Goals vs. Relationship Goals ",
      "Case Studies",
    ],
    col: "col-xl-4 col-lg-4 col-sm-6",
  },
];

const TESTIMONIALS: { text: string; img: string; name: string }[] = [
  {
    text: "This course completely changed my perspective on relationships. I’ve become more self-aware, communicate better, and understand my partner’s emotions in a way I never did before. It was truly eye-opening",
    img: "https://p0.piqsels.com/preview/653/913/169/india-kolkata-indian-portrait.jpg",
    name: "Aditi Sharma",
  },
  {
    text: "Before this course, I struggled to maintain healthy relationships. I kept making the same mistakes without realizing it. Now, I’ve learned how to set boundaries, express my needs, and create meaningful connections. It was worth every minute!",
    img: "https://images.unsplash.com/photo-1572957946666-2e386e1e913d?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGluZGlhJTIwbWFufGVufDB8fDB8fHww",
    name: "Rahul Mehta ",
  },
  {
    text: "I always thought love was enough to sustain a relationship, but this course made me realize how important emotional intelligence and understanding are. I feel more confident in handling my relationships now.",
    img: "https://c1.wallpaperflare.com/preview/746/88/898/india-linda-forest-acre.jpg",
    name: "Sanya Kapoor",
  },
  {
    text: "I never really understood why my relationships failed until I took this course. The insights I gained helped me reflect on my past patterns and make better choices. I now feel ready for a healthier and happier future!",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8MxZTKsUBL0rS0y-3IVMzB6NJzEhpsNTDfw&s",
    name: "Aakash Verma",
  },
  {
    text: "This course helped me not just in my romantic relationship but also in my friendships and family dynamics. I now understand how to handle conflicts maturely and communicate effectively. Highly recommended!",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfGtDrAySd9A3m88IW0iujkQNpjO6fIPgnHQ&s",
    name: "Megha Dutta",
  },
  {
    text: "I used to avoid deep conversations and bottle up my emotions, which led to misunderstandings. After this course, I feel more confident in expressing myself and truly listening to others. It has made a huge difference in my life!",
    img: "https://media.licdn.com/dms/image/v2/C5603AQFzYjmuQXXlMg/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1595855454070?e=2147483647&v=beta&t=bc4H7MrkhBfGPmBLiRzl7CwYxZBwn73_vFAcLEGiKT0",
    name: "Neha Sethi",
  },
  {
    text: "I’ve always been afraid of commitment, but this course helped me understand my fears and work through them. Now, I feel more secure in my relationships and know what I truly want. Life-changing experience!",
    img: "https://media.licdn.com/dms/image/v2/C4D03AQELv_H_bh5nnQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1663681275130?e=2147483647&v=beta&t=ZFc-8klXdaEj9EFeW-wN_4LMraNyB_OVJH4Jjluxnlo",
    name: "Kajal Malhotra",
  },
  {
    text: "Taking this course was one of the best decisions I’ve made. It taught me how to recognize red flags, build strong connections, and prioritize my emotional well-being. I wish I had done it sooner!",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpassTvRQC_67PcGELECs-D762v6VSPUltkBhtPtOQ3DOJVyG-sB4d2S-_Mp2zlI-SR00&usqp=CAU",
    name: "Priya Narang",
  },
  {
    text: "I never realized how much my past experiences affected my present relationships. This course helped me heal, grow, and build stronger connections. If you’re struggling in relationships, you need this!",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpIXwhrwYZzIUZWnEjrQB_lgSWepSXYkP41Q&s",
    name: "Rohan Gupta",
  },
  {
    text: "I came into this course thinking I’d learn about relationships, but I ended up learning so much about myself. It has truly transformed the way I connect with people and navigate emotions. A must-do for everyone!",
    img: "https://media.licdn.com/dms/image/v2/C5103AQFcR5_fXuAcUQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1547201994748?e=2147483647&v=beta&t=-gKzxeIdI0vrBjn7PfH-Nd1amANsAJ5bY0sJKjGgAn8",
    name: "Tanya Bansal",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Who is this course for?",
    a: "This course is designed for Indian couples, individuals in relationships, newlyweds, and even singles who want to understand relationship dynamics better. Whether you're struggling with communication, trust issues, or balancing modern relationships with traditional values, this course offers insights and solutions for everyone. ",
  },
  {
    q: "How will this course help me improve my relationships?",
    a: "You'll learn practical strategies to communicate effectively, resolve conflicts, build emotional intimacy, and strengthen trust. The course focuses on real-life challenges faced by Indian couples, such as handling family expectations, maintaining work-life balance, and keeping romance alive over time. ",
  },
  {
    q: "Can this course help with arranged marriage challenges? ",
    a: "Absolutely! The course covers key topics related to building compatibility, understanding each other's expectations, and navigating family dynamics—issues that are especially common in arranged marriages in India. ",
  },
  {
    q: "Will I get practical exercises to apply in real life? ",
    a: "Yes! The course includes practical exercises, real-life case studies, and actionable relationship tips that you can immediately apply to strengthen your bond and improve understanding with your partner. ",
  },
  {
    q: "What if my partner is not interested in joining the course?",
    a: "No worries! The course is designed in a way that even if you take it alone, you’ll gain valuable insights to improve your approach, communication style, and emotional intelligence—positively impacting your relationship. ",
  },
  {
    q: "How is this course different from couples therapy?",
    a: "Unlike therapy, which focuses on resolving deep-seated personal issues, this course provides practical psychological insights and skills to proactively enhance your relationship. It’s a self-paced, learning-driven approach that empowers you to take charge of your relationship dynamics.",
  },
];

function QuoteIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      width="50px"
      height="40px"
      viewBox="0 0 50 40"
    >
      <path d="M21.8750977,2.18046875 C22.4503906,2.18046875 22.9167969,1.7140625 22.9167969,1.13876953 C22.9167969,0.563476562 22.4503906,0.0970703125 21.8750977,0.0970703125 C9.79960938,0.110839844 0.0138671875,9.89658203 2.76635467e-06,21.9720703 L2.76635467e-06,28.2220703 C-0.01796875,34.56875 5.11230469,39.728418 11.4588867,39.7465793 C17.8055664,39.7645508 22.9652344,34.6342773 22.9833957,28.2876953 C23.0013672,21.9410156 17.8710938,16.7813477 11.5245117,16.7632813 C7.77705078,16.7526367 4.25966797,18.5698242 2.10009766,21.6325195 C2.29296875,10.8446289 11.0853516,2.19580078 21.8750977,2.18046875 Z"></path>
      <path d="M38.5416992,16.7638672 C34.8157227,16.7667969 31.3244141,18.5832031 29.1833984,21.6326172 C29.3763672,10.8446289 38.16875,2.19580078 48.9583984,2.18056641 C49.5336914,2.18056641 50.0000977,1.71416016 50.0000977,1.13886719 C50.0000977,0.563574219 49.5336914,0.0971679688 48.9583984,0.0971679688 C36.8829102,0.1109375 27.097168,9.89667969 27.0833984,21.972168 L27.0833984,28.222168 C27.0833984,34.5503906 32.2134766,39.6804687 38.5416992,39.6804687 C44.8699219,39.6804687 50.0000977,34.5503906 50.0000977,28.222168 C50.0000977,21.8939453 44.8700195,16.7638672 38.5416992,16.7638672 Z"></path>
    </svg>
  );
}

const PAGE_CSS = `
  .video-wrapper { position: relative; width: 100%; padding-bottom: 56.25%; height: 0; overflow: hidden; }
  .video-wrapper iframe { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 10px; pointer-events: auto; }
  .video-container2 { position: relative; max-width: 100%; height: auto; margin: 5% auto; overflow: hidden; border: 5px solid rgba(255, 255, 255, 0.8); border-radius: 15px; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3); }
  @media (max-width: 768px) {
    .video-container2 { height: auto; }
    .counter-item-03 { margin-left: 22%; }
    .herosection { width: 100% !important; margin-right: 0 !important; text-align: center; padding: 20px; }
  }
  .mentor-img { width: 270px; height: 270px; border-radius: 50%; object-fit: cover; overflow: hidden; margin: 0 auto; }
  .team-item__content { text-align: center; }
  @media (max-width: 768px) {
    .mentor-img { width: 200px !important; height: 200px; }
    .relationship-page .col-sm-6 { display: flex; flex-direction: column; align-items: center; justify-content: center; }
  }
  .accreditation .categories-item__link { border-top: 5px solid #07a64b; background-color: #E7F6ED; border-left: none; }
  .accreditation .categories-item { margin-bottom: 30px; }
  .testimonial-info__image img { width: 80px; height: 80px; object-fit: cover; }
  /* The old page kept line breaks on phones (style.css hides them below 768px) */
  @media only screen and (max-width: 767px) { .relationship-page br { display: block; } }
  /* Bootstrap paragraph / list spacing, which the site's Tailwind base styles reset */
  .relationship-page p { margin-bottom: 1rem; }
  .relationship-page .accordion-body p { margin-bottom: 0; }
  .relationship-page .categories-item__info ul { padding-left: 2rem; margin-bottom: 1rem; list-style: disc; }
`;

export default function RelationshipPsychologyView() {
  const [openFaq, setOpenFaq] = useState(0);

  // Testimonials slider: same settings as the old site's main.js (.testimonial-active-02)
  useEffect(() => {
    let swiper: any = null;
    let tries = 0;
    const timer = setInterval(() => {
      const Swiper = (window as any).Swiper;
      if (Swiper) {
        clearInterval(timer);
        swiper = new Swiper(".relationship-page .testimonial-active-02 .swiper", {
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
        });
      } else if (++tries > 50) {
        clearInterval(timer);
      }
    }, 200);
    return () => {
      clearInterval(timer);
      if (swiper?.destroy) swiper.destroy(true, true);
    };
  }, []);

  return (
    <div className="relationship-page">
      <style>{PAGE_CSS}</style>

      {/* Hero */}
      <div className="slider-section pt-0 pb-0">
        <div className="slider-wrapper scene">
          <div className="container">
            <div className="row align-items-center ">
              <div className="col-md-6 herosection">
                <div className="slider-widget">
                  <div className="slider-caption" style={{ margin: "7%" }}>
                    <h1 className="slider-caption__main-title ">
                      Relationship <br /> Psychology
                    </h1>
                    <h3 className="slider-caption__sub-title">
                      Gain a deeper understanding of human behaviour
                    </h3>
                    <p>
                      Let’s be honest: relationships can be complicated. Whether it’s
                      miscommunication, trust issues, or the constant struggle of balancing
                      expectations, managing life after marriage to dealing with long-distance
                      challenges or even bridging the gap between love and arranged marriages{" "}
                      <strong>—every relationship has its own unique formula.</strong>{" "}
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="video-container2" id="videoContainer2">
                  <div className="video-wrapper">
                    <iframe
                      id="youtubeVideo2"
                      src="https://www.youtube.com/embed/8iH2vnlwMJI?rel=0&playsinline=1"
                      title="YouTube video player"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ border: 0 }}
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About the program */}
      <div className="about-section section-padding-02 scene">
        <div className="container">
          <div className="about-wrapper scene">
            <div className="about-main-content">
              <div className="row align-items-center gy-10">
                <div className="col-md-12">
                  <div className="about-content">
                    <div className="section-title mb-2">
                      <h2 className="section-title__title-02 text-center">
                        <span>About The Program</span>
                      </h2>
                    </div>
                    <div className="text-center">
                      <p className="mb-2 ">
                        Let’s be real- relationships these days aren’t easy, right? Whether it’s
                        miscommunication, trust issues, or the constant struggle of balancing
                        expectations, navigating love and relationships can feel like a never-ending
                        puzzle.{" "}
                      </p>
                      <p className="mb-2 ">
                        <span className="fw-bold">
                          Want to crack that formula? You’re in the right place!{" "}
                        </span>{" "}
                      </p>
                      <p className="mb-2 ">
                        With{" "}
                        <span className="fw-bold">
                          {" "}
                          Counsel India’s Relationship Psychology Growth Course,
                        </span>{" "}
                        you&apos;ll learn how to truly understand your relationships, identify
                        emotional triggers, and strengthen your bond with your loved ones. It’s time
                        to explore relationship psychology—because understanding the why behind
                        emotions can help you build a healthier, happier relationship.{" "}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img
          className="about-section__shape-03"
          data-depth="-0.4"
          src="https://prod-s3.counselindia.com/images/shape/edumall-shape-grid-dots.png"
          alt="Psychology background"
        />
        <div className="about-section__shape-04" data-depth="0.4"></div>
      </div>

      {/* Certificate + enrol card, then facilitator */}
      <div className="slider-section pt-0 pb-0">
        <div className="slider-wrapper scene">
          <div className="container">
            <div
              className="row align-items-center "
              style={{ marginTop: "5%", marginBottom: "5%" }}
            >
              <div className="col-md-6 herosection">
                <div className="slider-widget">
                  <div className="slider-caption" style={{ marginBottom: "7%" }}>
                    <h2 className="section-title__title-03">
                      Before you ask, we do give certificates!
                    </h2>
                    <p>Get certified upon course completion and supercharge your life. </p>
                    <img
                      src="https://prod-s3.counselindia.com/mastergalaxyimages/Short%20Course%20Sample%20Certificates%20_1726905700.jpg"
                      alt="certificate image"
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="event-details__booking-info" style={{ maxWidth: 420 }}>
                  <div className="speaker-item ">
                    <div className="title" style={{ margin: "10%" }}>
                      <img src="/assets/images/dark-logo.png" alt="Counsel India" />
                    </div>
                    {[
                      ["fa fa-bar-chart", "Advance"],
                      ["far fa-clock", "6 Lessons"],
                      ["fa fa-address-book", "21 Seats Left"],
                      ["fa fa-book", "Certificate of Completion"],
                      ["fa fa-users", "7k+ People Enrolled"],
                    ].map(([icon, label]) => (
                      <h6
                        key={label}
                        className="speaker-item__name font-size-6 text-left"
                        style={{ marginTop: "3%", marginLeft: "15%" }}
                      >
                        <i className={icon} style={{ marginRight: "5%" }}></i> {label}
                      </h6>
                    ))}
                    <div style={{ textAlign: "center" }}>
                      <a
                        className="btn btn-primary btn-hover-primary"
                        style={{ marginTop: "3%", display: "inline-block" }}
                        href={ENROLL_URL}
                      >
                        Enroll Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <h2 className="section-title__title text-center">Meet Your Course Facilitator</h2>
            <div className="row gy-6" style={{ marginTop: "5%", gap: "5%" }}>
              <div className="col-lg-3 col-md-4 col-sm-6">
                <div className="team-item" data-aos="fade-up" data-aos-duration="1000">
                  <div className="team-item__image">
                    <img
                      src="https://prod-s3.counselindia.com/mastergalaxyimages/1723480065636_1740205672.jpeg"
                      alt="Sohini Dutt"
                      className="mentor-img"
                    />
                  </div>
                  <div className="team-item__content text-center">
                    <h3 className="team-item__name">Sohini Dutt</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key takeaways */}
      <div className="campus-section section-padding-01">
        <div className="container custom-container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-title" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="section-title__title text-center">Program Key Takeaways</h2>
              </div>
            </div>
          </div>
          <div className="campus-wrapper scene">
            <div className="campus">
              <div className="row gy-6 align-items-center">
                <div className="col-md-12">
                  <div className="campus-widget">
                    {TAKEAWAYS.map((t, i) => (
                      <div
                        key={i}
                        className="campus-widget-item"
                        data-aos="fade-up"
                        data-aos-duration="1000"
                      >
                        <div className="campus-widget-item__icon">
                          <i className={t.icon}></i>
                        </div>
                        <div className="campus-widget-item__content">
                          <h3 className="campus-widget-item__title">
                            <a>{t.title}</a>
                          </h3>
                          {t.extraP && <p></p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course modules */}
      <div className="container">
        <div className="section-title" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="section-title__title text-center">Course Modules</h2>
        </div>
        <div className="row accreditation justify-content-center">
          {MODULES.map((m) => (
            <div key={m.title} className={m.col}>
              <div
                className="categories-item aos-init aos-animate"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <div className="categories-item__link">
                  <div className="categories-item__info">
                    <h3 className="categories-item__name">{m.title}</h3>
                    <p className="categories-item-02__description"></p>
                    <ul>
                      {m.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                    <p></p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials + FAQ */}
      <div className="testimonial-section bg-color-01 section-padding-01 scene">
        <div className="container">
          <div className="section-title" data-aos="fade-up" data-aos-duration="1000">
            <h2 className="section-title__title text-center">
              {" "}
              Inspiring <mark>Testimonials </mark>
            </h2>
          </div>
          <div
            className="testimonial-active-02 swiper-dots-style"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <div className="swiper">
              <div className="swiper-wrapper">
                {TESTIMONIALS.map((t) => (
                  <div className="swiper-slide" key={t.name}>
                    <div className="testimonial-item bg-white">
                      <div className="testimonial-quote-icon">
                        <QuoteIcon />
                      </div>
                      <div className="testimonial-main-content">
                        <div className="testimonial-caption">
                          <p>{t.text}</p>
                        </div>
                        <div className="testimonial-info">
                          <div className="testimonial-info__image">
                            <img src={t.img} alt="Avatar" width={60} height={60} />
                          </div>
                          <div className="testimonial-info__caption">
                            <h5 className="testimonial-info__name">{t.name}</h5>
                            <p></p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="swiper-pagination"></div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ: after the testimonial section, as on the old page */}
      <div className="section-title text-center" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="section-title__title-03 mark-title" style={{ paddingTop: "5%" }}>
          Frequently Asked Questions
        </h2>
      </div>
      <div className="row gy-10 align-items-center" style={{ paddingBottom: "5%" }}>
        <div className="col-lg-10 offset-lg-1">
          <div className="faq-accordion" data-aos="fade-up" data-aos-duration="1000">
            <div className="accordion" id="accordionFAQ">
              {FAQS.map((f, i) => (
                <div className="accordion-item" key={f.q}>
                  <button
                    type="button"
                    className={`accordion-button${openFaq === i ? "" : " collapsed"}`}
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    {f.q}
                  </button>
                  <div className={`accordion-collapse collapse${openFaq === i ? " show" : ""}`}>
                    <div className="accordion-body">
                      <p>{f.a}</p>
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
