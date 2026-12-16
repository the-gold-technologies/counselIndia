"use client";
import React, { useEffect, useState } from "react";
import { PARTNERS_ACTIVE, useLegacySwiper } from "@/components/common/useLegacySwiper";

/**
 * "Master Competitive Exams with a Healthy Mind" bootcamp — the old website's /bootcamp page,
 * rebuilt with the same markup and classes (styles from /assets/css/style.css), so it looks the
 * same. Images are copied into /public/bootcamp; partner logos reuse /public/course.
 */

const REGISTER_URL = "https://forms.gle/6NmPt9uQ9boY9smZ8";

const FEATURES = [
  "Mindfulness Session",
  "Expert-Led Study Techniques",
  "Stress Management Skills",
  "Time Management Strategies",
  "Mental and Wellness Insights",
  "Positive Psychology Principles",
  "Peer Support and Networking",
  "Exam Strategy Development",
  "Personalized Feedback",
  "Comprehensive Resources",
];

const BENEFITS = [
  "Stress Management Skills",
  "Optimized Study Methods",
  "Time Management",
  "Time allocation per section, question prioritization, and critical thinking techniques",
  "Maintaining work-life balance",
  "Improve concentration and sustain attention span",
  "Proven study techniques that maximize retention and comprehension",
];

const TESTIMONIALS = [
  {
    title: "Hands-On Learning",
    text: "After my first session with Mrs. Priyanka Bhattacharjee I was very happy that I chose her. She was very easy to talk to and made me feel comfortable. I trusted her with everything I said and never felt pressured while with her. She taught me the most valuable piece of information – that I am in control of my life, everything is my decision and my choice. I left every session amazed with the results.",
    img: "/bootcamp/t1.jpg",
    name: "Sohini Dutta",
  },
  {
    title: "Expert Guidance",
    text: "I’ve seen half a dozen of counseling organizations over the years and few of them I have takes services too. Counsel India method is conversational and delicate — they work by asking the right questions at the right time, and by demystifying mental illness. They are there to supplement your internal dialogue, and to guide everyone along the path to live freely. As long as I am in Delhi, if I need a counsellor again, I know where to approach.",
    img: "/bootcamp/t2.jpg",
    name: "Faizil",
  },
  {
    title: "Industry Updates",
    text: "My experience of the appointment with Mrs. Aanchal Harjai was characterized by a relaxing and conversational atmosphere in which the salient points of my condition and their potential treatment were discussed and plans for the future considered. I feel very positive now that with the support of a Counsel India I will be able to address certain mental health issues and refocus on my future. Thanks!",
    img: "/bootcamp/t3.jpg",
    name: "Nidha khan",
  },
  {
    title: "Great quality!",
    text: "I thoroughly enjoyed my sessions with Mr. Bobby Thakur. He is the most considerate and patient person I could imagine. His passionate opposition against black and white thinking and labeling was a huge eye opener for me. It made for a most welcoming atmosphere in his sessions and gradually led to an inner reconciliation with my anxiety and sleep issues. His many practical suggestions extremely helpful and played an important role in my day to day anxiety management.",
    img: "/bootcamp/t4.jpg",
    name: "Priyanka Singh",
  },
];

const COUNTERS = [
  {
    icon: "/bootcamp/c3.svg",
    count: "96%",
    text: "Of our learners say that our courses helped them to shape their careers",
  },
  {
    icon: "/bootcamp/c7.svg",
    count: "96%",
    text: "Of our learners find our courses engaging and attest to their excellence",
  },
  {
    icon: "/bootcamp/c2.svg",
    count: "66%",
    text: "Of our learners are Working Professionals and Entrepreneurs",
  },
  {
    icon: "/bootcamp/c6.svg",
    count: "6-12",
    text: "Months course duration is most popularly sought after course duration on our platform",
  },
];

const CHECKLIST = [
  "Attend mindfulness sessions to reduce exam stress and enhance focus.",
  "Learn proven study techniques for efficient exam preparation.",
  "Gain skills to manage stress and maintain a healthy mindset.",
  "Develop time management strategies for effective study planning.",
  "Receive insights into nutrition, exercise, and sleep for peak performance.",
  "Discover positive psychology principles to boost motivation and resilience.",
  "Connect with a supportive community of peers and mentors.",
  "Master exam-taking strategies for optimal performance.",
  "Cultivate habits for sustained academic success and personal well-being.",
  "Access resources and tools to enhance your competitive exam readiness.",
];

const VALUE_DAY: { title: string; col: string }[] = [
  { title: "Expert Guidance", col: "col-xl-3 col-lg-4 col-sm-6" },
  { title: "Interactive Workshops", col: "col-xl-3 col-lg-4 col-sm-6" },
  { title: "Networking Opportunities", col: "col-xl-3 col-lg-4 col-sm-6" },
  { title: "In-depth Discussions", col: "col-xl-3 col-lg-4 col-sm-6" },
  { title: "Personalized Feedback", col: "col-xl-3 col-lg-4 col-sm-6" },
  { title: "Resource Materials", col: "col-xl-4 col-lg-4 col-sm-6" },
  { title: "Career Insights", col: "col-xl-4 col-lg-4 col-sm-6" },
  { title: "Certificate of Participation", col: "col-xl-4 col-lg-4 col-sm-6" },
];

const ACCREDITED = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 6, 7, 5].map((n) =>
  n === 9 ? "/bootcamp/9.jpeg" : `/bootcamp/${n}.png`
);

const BONUSES = [
  {
    img: "/bootcamp/bonus1.jpg",
    title: "Exam toolkit",
    text: "Gain access to a complete exam toolkit featuring expert tips, unique strategies, case studies, and FAQs designed to help you successfully crack competitive exams while maintaining mental well-being.",
  },
  {
    img: "/bootcamp/bonus2.jpg",
    title: "Certificate of Participation",
    text: "Receive a Certificate of Participation upon successfully completing 1.5 hours of the bootcamp session.",
  },
  {
    img: "/bootcamp/bonus3.jpg",
    title: "Psychology dose course",
    text: "Get our Psychology Dose Course, valued at 4,999 INR, completely free of cost.",
  },
];

const AUDIENCE = [
  { icon: "/bootcamp/coach.png", title: "CAT/GMAT/GRE aspirants" },
  { icon: "/bootcamp/police-officer.png", title: "UPSC aspirants" },
  { icon: "/bootcamp/professor.png", title: "NEET students" },
  { icon: "/bootcamp/connect.png", title: "Students preparing for board exams" },
  { icon: "/bootcamp/team.png", title: "Parents" },
  { icon: "/bootcamp/entrepreneur.png", title: "Teachers" },
];

const LEARNERS_WORK_AT = Array.from({ length: 13 }, (_, i) => `/course/partner${i + 1}.jpg`);

const FAQS: { q: string; a: string }[] = [
  {
    q: "Who can participate in the bootcamp?",
    a: "Our bootcamp is designed for anyone preparing for competitive exams such as CAT, GMAT, GRE, UPSC, NEET, or board exams, seeking to enhance their exam preparation with a focus on mental wellness.",
  },
  {
    q: "What methods does the bootcamp use to promote a healthy mindset?",
    a: "We employ a combination of mindfulness practices, stress management techniques, and personalized coaching to help participants build resilience and maintain mental clarity during exam preparation.",
  },
  {
    q: "Will there be a guest speaker session?",
    a: "Certainly! We are delighted to invite renowned former IFS officer, B.C. Nigam, to the session. He will share valuable insights on effective strategies for cracking competitive exams, improving memory retention, preparation tips and tricks, preventing burnout, and other helpful advice.",
  },
  {
    q: "How long is the bootcamp, and what does it involve?",
    a: "The bootcamp will be conducted from 8:00-9:30 PM, featuring an interactive mind-building session, one-on-one mentoring sessions, live interaction with experienced trainers with years of experience in the industry and practical strategies designed to meet each participant's needs.",
  },
  {
    q: "What are the qualifications of the trainers?",
    a: "Our trainers are experienced professionals in both exam preparation and mental health coaching, dedicated to supporting participants through their journey with expertise and empathy.",
  },
  {
    q: "How can I benefit from participating in this bootcamp?",
    a: "By joining our bootcamp, you'll acquire essential skills to manage exam stress effectively, enhance focus and concentration, and approach your exams with confidence and a positive mindset.",
  },
  {
    q: "Will I get any freebies or additional resources?",
    a: "Absolutely! You'll receive a comprehensive toolkit, free Psychology Dose course worth 5000 INR, session recordings, access to a community forum, and the option to participate in follow-up sessions. These resources are designed to support your ongoing progress and success long after the session concludes.",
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

function RegisterButton({ label, style }: { label: string; style?: React.CSSProperties }) {
  return (
    <div className="container3">
      <a href={REGISTER_URL} className="buy-now-button-bootcamp" style={style}>
        <span>{label}</span>
      </a>
    </div>
  );
}

const PAGE_CSS = `
  .bootcamp-page .bannerbootcamp {
    background-image: linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0)), url('/bootcamp/banner.jpg');
    background-position: center; width: 100%; min-height: 700px; position: relative;
    display: flex; justify-content: center; align-items: center; color: white; font-size: 14px;
    text-align: center; box-shadow: inset 0 -670px 800px rgba(0,0,0,0.9);
  }
  .bootcamp-page .image-grid { display: flex; justify-content: center; align-items: center; margin-top: 20px; }
  .bootcamp-page .image-grid > img { width: 400px; height: 350px; margin: 0 25px; border-radius: 20px; object-fit: cover; }
  .bootcamp-page .iframe-container { position: relative; width: 400px; max-width: 100%; height: 310px; overflow: hidden; }
  .bootcamp-page .iframe-container iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
  @media (max-width: 768px) {
    .bootcamp-page .image-grid { flex-direction: column; }
    .bootcamp-page .image-grid > img { margin: 15px 0; width: 90%; height: auto; }
    .bootcamp-page .bannerbootcamp { background-color: darkgray; padding: 40px 0; }
  }
  .bootcamp-page .wgrid { display: flex; justify-content: space-between; margin-top: 40px; }
  .bootcamp-page .wgrid > div { flex: 0 0 23%; }
  @media (max-width: 767px) {
    .bootcamp-page .wgrid { flex-wrap: wrap; justify-content: center; }
    .bootcamp-page .wgrid > div { flex: 0 0 calc(50% - 20px); margin-bottom: 20px; }
  }
  .bootcamp-page .about-image__grid-container { display: flex; flex-direction: column; align-items: center; }
  .bootcamp-page .about-image__row { display: flex; justify-content: center; margin-bottom: 20px; }
  .bootcamp-page .about-image__stat { width: 380px; height: auto; margin: 0 20px; }
  @media (max-width: 768px) {
    .bootcamp-page .about-image__row { flex-direction: column; align-items: center; margin-bottom: 40px; }
    .bootcamp-page .about-image__stat { width: 80%; margin: 5px 0; }
  }
  .bootcamp-page .checkbox-container { border: 1px solid #004407; padding: 10px; border-radius: 5px; width: 100%; background: rgba(245,243,243,0.5); margin-top: 20px; }
  .bootcamp-page .checkbox-container h4 { font-size: 14px; }
  .bootcamp-page .practical-learning-checkbox { margin-right: 5px; }
  .bootcamp-page .image-grid3 { display: flex; justify-content: center; align-items: center; gap: 20px; }
  .bootcamp-page .image-grid3__item img { max-width: 100%; height: auto; border-radius: 10px; }
  @media screen and (max-width: 600px) { .bootcamp-page .image-grid3 { flex-direction: column; } }
  .bootcamp-page .accreditation .categories-item__link { border-top: 5px solid #07a64b; background-color: #E7F6ED; border-left: none; }
  .bootcamp-page .accreditation .categories-item { margin-bottom: 30px; }
  .bootcamp-page .container3 { display: flex; justify-content: center; align-items: center; }
  .bootcamp-page .buy-now-button-bootcamp {
    display: inline-block; padding: 16px 28px;
    background: linear-gradient(-90deg, #EE7752, #E73C7E, #23A6D5, #23D5AB, #EE7752); background-size: 400% 100%;
    text-transform: uppercase; font-weight: 700; border: none; border-radius: 0.25em; font-size: 13px;
    letter-spacing: 1px; margin: 10px 0 0; text-decoration: none; color: white; position: relative; overflow: hidden;
    animation: bootcampGradient 4s ease infinite; transition: transform 0.3s, box-shadow 0.3s;
  }
  .bootcamp-page .buy-now-button-bootcamp:hover { color: white; transform: scale(1.1); box-shadow: 0 0 15px rgba(255,255,255,0.3); }
  .bootcamp-page .buy-now-button-bootcamp span { position: relative; z-index: 1; }
  @keyframes bootcampGradient { 50% { background-position: 140% 50%; transform: skew(-2deg); } }
  .bootcamp-page p { margin-bottom: 1rem; }
  .bootcamp-page .accordion-body p { margin-bottom: 0; }
`;

export default function BootcampView() {
  const [tab, setTab] = useState<"features" | "benefits">("features");
  const [openFaq, setOpenFaq] = useState(0);

  // Logo sliders: same settings as the old site's main.js (.partners-active)
  useLegacySwiper(".bootcamp-accredited .swiper", PARTNERS_ACTIVE);
  useLegacySwiper(".bootcamp-learners .swiper", PARTNERS_ACTIVE);

  // Testimonials slider: same settings as the old site's main.js (.testimonial-active-02)
  useEffect(() => {
    let swiper: any = null;
    let tries = 0;
    const timer = setInterval(() => {
      const Swiper = (window as any).Swiper;
      if (Swiper) {
        clearInterval(timer);
        swiper = new Swiper(".bootcamp-page .testimonial-active-02 .swiper", {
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
          pagination: {
            el: ".bootcamp-page .testimonial-active-02 .swiper-pagination",
            clickable: true,
          },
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
    <div className="bootcamp-page">
      <style>{PAGE_CSS}</style>

      {/* Banner */}
      <div className="bannerbootcamp">
        <div className="edumall-box-section section-padding-02">
          <div className="container custom-container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div className="section-title text-center">
                  <h1 className="section-title__title-03" style={{ color: "white" }}>
                    Master Competitive Exams with a Healthy Mind :<mark> Exclusive Bootcamp! </mark>
                  </h1>
                  <h6 className="mt-2" style={{ color: "white" }}>
                    <strong>
                      Succeed in Competitive Exams with a <br />
                      Calm and Focused Mind
                    </strong>
                  </h6>
                </div>
                <div className="image-grid">
                  <img src="/bootcamp/hero.jpg" alt="Bootcamp" />
                  <div className="iframe-container">
                    <iframe
                      src="https://www.youtube.com/embed/lhrNQS8q-gk"
                      title="Counsel India bootcamp"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
                <RegisterButton label="Master Competitive Exams with Confidence and Clarity!" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features / Benefits tabs */}
      <div className="become-an-instructor section-padding-02">
        <div className="container custom-container">
          <div className="become-an-instructor__tabs">
            <ul className="nav justify-content-center">
              <li>
                <button
                  type="button"
                  className={tab === "features" ? "active" : ""}
                  onClick={() => setTab("features")}
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={tab === "benefits" ? "active" : ""}
                  onClick={() => setTab("benefits")}
                >
                  Benefits
                </button>
              </li>
            </ul>
            <div className="tab-content">
              <div className="tab-pane fade show active">
                <div className="row gy-10 align-items-center justify-content-center">
                  <div className="col-lg-6">
                    <div className="become-an-instructor__content">
                      <div className="become-an-instructor__caption">
                        <h4 className="become-an-instructor__title mb-3">
                          {tab === "features"
                            ? "Bootcamp Features"
                            : "How this BootCamp will Benefit You ?"}
                        </h4>
                        <ul className="tutor-course-segment__list-style-01">
                          {(tab === "features" ? FEATURES : BENEFITS).map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        {tab === "benefits" && (
                          <RegisterButton label="Jump into our 1-day bootcamp for FREE!" />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="become-an-instructor__image">
                      <div className="become-an-instructor__svg-icon">
                        <img src="/bootcamp/features.png" alt="Bootcamp features" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials + counters */}
      <div className="testimonial-section bg-color-01 section-padding-01 scene">
        <div className="container">
          <div className="section-title">
            <h2 className="section-title__title">
              Here’s why learners <mark>love us..</mark>
            </h2>
          </div>
          <div className="testimonial-active-02 swiper-dots-style">
            <div className="swiper">
              <div className="swiper-wrapper">
                {TESTIMONIALS.map((t) => (
                  <div className="swiper-slide" style={{ height: "auto" }} key={t.name}>
                    <div className="testimonial-item bg-white">
                      <div className="testimonial-quote-icon">
                        <QuoteIcon />
                      </div>
                      <div className="testimonial-main-content">
                        <div className="testimonial-caption">
                          <h3 className="testimonial-caption__title">{t.title}</h3>
                          <p style={{ textAlign: "justify" }}>{t.text}</p>
                        </div>
                        <div className="testimonial-info">
                          <div className="testimonial-info__image">
                            <img src={t.img} alt={t.name} width={60} height={60} />
                          </div>
                          <div className="testimonial-info__caption">
                            <h5 className="testimonial-info__name">{t.name}</h5>
                            <p className="testimonial-info__designation">Course Participant</p>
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
          <div className="wgrid">
            {COUNTERS.map((c) => (
              <div key={c.text}>
                <div className="counter-item-03">
                  <div className="counter-item-03__icon">
                    <img src={c.icon} alt="" />
                  </div>
                  <div className="counter-item-03__content">
                    <span className="counter-item-03__count">{c.count}</span>
                    <p className="counter-item-03__text">{c.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Student mental health statistics */}
      <div className="about-section section-padding-01">
        <div className="container custom-container">
          <div className="about-title">
            <div className="section-title mb-0">
              <h2 className="section-title__title-03">
                Student <mark>Mental Health Statistics</mark>
              </h2>
            </div>
          </div>
          <div className="about-image">
            <div className="about-image__grid-container">
              {[
                [1, 2, 3],
                [4, 5, 6],
              ].map((row) => (
                <div className="about-image__row" key={row.join()}>
                  {row.map((n) => (
                    <img
                      key={n}
                      className="about-image__stat"
                      src={`/bootcamp/stat${n}.png`}
                      alt={`Student mental health statistic ${n}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="container">
        <div className="section-title">
          <h2 className="section-title__title-03">
            <mark>Checkbox</mark>
          </h2>
        </div>
        <div className="checkbox-container">
          {CHECKLIST.map((item) => (
            <h4 key={item}>
              <label>
                <input type="checkbox" className="practical-learning-checkbox" /> {item}
              </label>
            </h4>
          ))}
        </div>
      </div>

      {/* Mentors */}
      <div
        className="testimonial-section bg-color-01 section-padding-01 scene"
        style={{ marginTop: 40 }}
      >
        <div className="container">
          <div className="section-title">
            <h2 className="section-title__title">
              Meet your <mark> Mentors</mark>
            </h2>
          </div>
          <div className="image-grid3">
            {["/bootcamp/mentor1.jpg", "/bootcamp/mentor2.jpg", "/bootcamp/mentor3.jpg"].map(
              (src, i) => (
                <div className="image-grid3__item" key={src}>
                  <img src={src} alt={`Mentor ${i + 1}`} />
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* What awaits you */}
      <div className="container" style={{ paddingTop: "5%" }}>
        <div className="section-title">
          <h2 className="section-title__title">
            What awaits you on <mark> this value-packed day!</mark>
          </h2>
        </div>
        <div className="row accreditation justify-content-center">
          {VALUE_DAY.map((v) => (
            <div key={v.title} className={v.col}>
              <div className="categories-item">
                <div className="categories-item__link">
                  <div className="categories-item__info">
                    <h3 className="categories-item__name" style={{ textAlign: "center" }}>
                      {v.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accredited by */}
      <div className="container">
        <div className="tutor-course-segment">
          <h2 className="section-title__title">
            Accredited by <mark> India’s Top and Best </mark>
          </h2>
          <div
            className="partners-active swiper-dots-style bootcamp-accredited"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <div className="swiper">
              <div className="swiper-wrapper">
                {ACCREDITED.map((src, i) => (
                  <div className="swiper-slide" key={`${src}-${i}`}>
                    <div className="partner-logo">
                      <div className="partner-logo__logo">
                        <img src={src} alt="Accreditation logo" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bootcamp of a lifetime */}
      <div className="countdown-signup-section bg-color-15 section-padding-01 scene">
        <div className="container">
          <div className="row gy-10 align-items-center justify-content-center">
            <div className="col-md-6">
              <div className="countdown-widget">
                <div className="countdown-title">
                  <h2 className="countdown-title__title">
                    Bootcamp of a <mark>lifetime!</mark>
                  </h2>
                  <h4>
                    Stand Out with Counsel India&apos;s Participation Certificate! Boost Your
                    Resume!
                  </h4>
                  <p>
                    Your resume shines brighter than ever, catching the eye of everyone. So, why
                    settle for ordinary when you can be certified by Counsel India and stand out
                    from the crowd?
                  </p>
                  <RegisterButton label="Your Success, Our Priority!" />
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="countdown-image text-center">
                <div className="countdown-image__image">
                  <img
                    src="/bootcamp/resourse-image.png"
                    alt="Bootcamp resources"
                    width={346}
                    height={309}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bonuses */}
      <div className="blog-section section-padding-02">
        <div className="container custom-container">
          <div className="section-title">
            <h2 className="section-title__title">
              Grab Your <mark>Bonuses</mark>
            </h2>
          </div>
          <div className="row gy-10">
            {BONUSES.map((b) => (
              <div className="col-xl-4 col-md-6" key={b.title}>
                <div className="blog-item-02">
                  <div className="blog-item-02__image">
                    <img src={b.img} alt={b.title} width={370} height={201} />
                  </div>
                  <div className="blog-item-02__content">
                    <h3 className="blog-item-02__title">{b.title}</h3>
                    <p>{b.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Join us if you are a */}
      <div className="section-padding-01">
        <div className="container">
          <div className="section-title text-center">
            <h2 className="section-title__title-02">
              Join us if <mark>you are</mark> a
            </h2>
          </div>
          <div className="row g-6">
            {AUDIENCE.map((a) => (
              <div className="col-lg-3 col-sm-6" key={a.title}>
                <div className="edumall-box-item text-center">
                  <div className="edumall-box-item__icon">
                    <img src={a.icon} alt="" width={80} height={80} />
                  </div>
                  <div className="edumall-box-item__content">
                    <h4 className="edumall-box-item__title">{a.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <RegisterButton label="Secure Your Spot Now!/-" />
      </div>

      {/* Our learners work at */}
      <div className="container">
        <div className="tutor-course-segment">
          <p className="tutor-course-segment__title">Our Learners Work At</p>
          <div
            className="partners-active swiper-dots-style bootcamp-learners"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <div className="swiper">
              <div className="swiper-wrapper">
                {LEARNERS_WORK_AT.map((src, i) => (
                  <div className="swiper-slide" key={`${src}-${i}`}>
                    <div className="partner-logo">
                      <div className="partner-logo__logo">
                        <img src={src} alt="Partner logo" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="container" style={{ paddingBottom: "5%" }}>
        <div className="faq-section tutor-course-segment">
          <h4 className="tutor-course-segment__title">Frequently Asked Questions</h4>
          <div className="faq-accordion">
            <div className="accordion">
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
