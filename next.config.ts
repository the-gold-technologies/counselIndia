import type { NextConfig } from "next";

const COURSE = "/course";
const BLOG = "/blog-detail";
const COUNSELLORS = "/counsellors-network";

/**
 * Old-site URLs that Search Console (2026-12-09 export) still shows but that 404 here,
 * each sent to the closest page that exists now. [source, destination]
 * In a source, ( ) must be escaped as \\( \\). Sources match case-insensitively, so never add
 * one that differs from its destination only in letter case: it would redirect to itself.
 */
const LEGACY_REDIRECTS: [string, string][] = [
  // Old top-level pages
  ["/live-courses.html", "/all-courses-list"],
  ["/course-list.html", "/all-courses-list"],
  ["/all-colors-list", "/all-courses-list"],
  ["/all-cursos-list", "/all-courses-list"],
  ["/certification-in-child-psychology", `${COURSE}/certificate-in-child-psychology`],
  ["/pg-diploma", `${COURSE}/pg-diploma-in-counselling-psychology-clinical-skills`],
  ["/diploma-in-career-conselling", "/all-courses-list"],
  ["/diploma-in-child-psychology-parenting", `${COURSE}/diploma-in-child-psychology-parenting`],
  ["/counseling-master-basic", `${COURSE}/counselling-master-course-foundation`],
  ["/counseling-master-class", `${COURSE}/counselling-master-course-intermediate`],
  ["/counseling-master-advance", `${COURSE}/counselling-master-course-advanced`],
  ["/internship-conselling", `${COURSE}/psychology-internship-clinical-psychology`],
  ["/internship-clinical", `${COURSE}/psychology-internship-clinical-psychology`],
  ["/how_to", `${BLOG}/how-to-become-a-counsellor`],
  ["/top_10", `${BLOG}/top-10-reasons-why-do-people-choose-psychology-as-a-career`],
  ["/top_job", `${BLOG}/top-10-jobs-you-can-opt-for-with-a-bachelor-s-degree-in-psychology`],
  [
    "/the-importance",
    `${BLOG}/the-importance-of-psychology-in-our-daily-life-understanding-ourselves-and-the-world-around-us`,
  ],
  ["/personal-counselling.html", COUNSELLORS],
  ["/book-session.html", COUNSELLORS],
  ["/counselors-network", COUNSELLORS],
  ["/membership.html", "/membership"],
  ["/event.html", "/event"],
  ["/ci-business.html", "/ci-business"],
  ["/bootcamp", "/event"],
  ["/counselor-se-charcha", "/events/counsellor-se-charcha"],
  ["/supportfaq", "/faq"],
  ["/counselindia-web", "/"],
  ["/wp-content/:path*", "/blog"],
  ["/counsellor-details/:slug", "/counsellors-details/:slug"],

  // Course slugs that changed or were mistyped
  ...(
    [
      [
        "pg-diploma-in-counseling-psychology-clinical-skills",
        "pg-diploma-in-counselling-psychology-clinical-skills",
      ],
      [
        "pg-diploma-counselling-psychology-clinical-skills",
        "pg-diploma-in-counselling-psychology-clinical-skills",
      ],
      ["pg-diploma-in-counselling-skills", "pg-diploma-in-counselling-psychology-clinical-skills"],
      ["counseling-master-course-foundation", "counselling-master-course-foundation"],
      ["counseling-master-course-advanced", "counselling-master-course-advanced"],
      ["counsel-india/counselling-master-course-advanced", "counselling-master-course-advanced"],
      ["diploma-in-child-parenting", "diploma-in-child-psychology-parenting"],
      ["diploma-in-child-padding", "diploma-in-child-psychology-parenting"],
      ["therapy-master-course-online", "therapy-master-course"],
      ["child-psychology-program", "certificate-in-child-psychology"],
      ["certificate-in-child-programming", "certificate-in-child-psychology"],
      ["certificate-in-child-development-learning", "certificate-in-child-psychology"],
      ["psychology-internship-clinical-payroll", "psychology-internship-clinical-psychology"],
      ["psychology-internship-clinical-programming", "psychology-internship-clinical-psychology"],
      ["soup-counselling-internship", "psychology-internship-clinical-psychology"],
      [
        "masters-in-child-physics-work-integrated-skill-based-program\\)",
        "masters-in-child-psychology-work-integrated-skill-based-program)",
      ],
    ] as const
  ).map(([from, to]): [string, string] => [`${COURSE}/${from}`, `${COURSE}/${to}`]),

  // Blog slugs that changed or were mistyped
  ...(
    [
      [
        "how-to-be-an-rci-registered-psychologist-in-india",
        "how-to-become-an-rci-registered-psychologist-in-india",
      ],
      [
        "how-to-become-a-rci-registered-psychologist-in-india",
        "how-to-become-an-rci-registered-psychologist-in-india",
      ],
      [
        "how-to-become-an-rci-registered-practitioner-in-india",
        "how-to-become-an-rci-registered-psychologist-in-india",
      ],
      [
        "how-to-become-an-rci-registered-registered-psychologist-in-india",
        "how-to-become-an-rci-registered-psychologist-in-india",
      ],
      ["how-to-according-to-rci", "how-to-become-an-rci-registered-psychologist-in-india"],
      [
        "how-can-i-practice-as-mental-health-expert-if-i-am-not-from-a-psychology-background",
        "how-can-i-practice-as-mental-health-expert",
      ],
      [
        "how-can-i-practice-as-mental-health-expert-id-not-from-a-psychology-background",
        "how-can-i-practice-as-mental-health-expert",
      ],
      [
        "how-can-i-practice-as-mental-health-expert-if-1-am-not-from-a-psychology-background",
        "how-can-i-practice-as-mental-health-expert",
      ],
      [
        "how-can-i-practice-as-mental-health-expert-if-i-am-from-",
        "how-can-i-practice-as-mental-health-expert",
      ],
      [
        "how-can-i-practice-as-mental-health-expert-if-i-am-not-from-a",
        "how-can-i-practice-as-mental-health-expert",
      ],
      [
        "how-can-i-practice-as-mental-health-expert-if-nicht",
        "how-can-i-practice-as-mental-health-expert",
      ],
      [
        "how-to-practice-as-mental-health-expert-if-i-am-not-from-a-psychology-background",
        "how-can-i-practice-as-mental-health-expert",
      ],
      ["how-to-become-a-counselor-without-a-degree", "how-can-i-practice-as-mental-health-expert"],
      [
        "how-to-become-a-counselor-without-a-psychology-degree",
        "how-can-i-practice-as-mental-health-expert",
      ],
      [
        "top-10-reasons-why-do-choose-psychology-as-a-career",
        "top-10-reasons-why-do-people-choose-psychology-as-a-career",
      ],
      [
        "top-10-reasons-why-do-people-choice-psychology-as-a-career",
        "top-10-reasons-why-do-people-choose-psychology-as-a-career",
      ],
      [
        "top-10-reasons-why-do-pople-choose-psychology-as-a-career",
        "top-10-reasons-why-do-people-choose-psychology-as-a-career",
      ],
      [
        "top-10-reasons-why-do-psychology-as-a-career",
        "top-10-reasons-why-do-people-choose-psychology-as-a-career",
      ],
      [
        "top-10-renois-why-do-people-choose-psychology-as-a-career",
        "top-10-reasons-why-do-people-choose-psychology-as-a-career",
      ],
      [
        "top-10-why-do-people-choose-psychology-as-a-career",
        "top-10-reasons-why-do-people-choose-psychology-as-a-career",
      ],
      [
        "why-do-people-choose-psychology-as-a-career",
        "top-10-reasons-why-do-people-choose-psychology-as-a-career",
      ],
      [
        "top-10-jobs-you-can-opt-for-while-studying-psych",
        "top-10-jobs-you-can-opt-for-with-a-bachelor-s-degree-in-psychology",
      ],
      [
        "top-10-jobs-you-can-opt-for-with-a-bachelors-degree-in-psychology",
        "top-10-jobs-you-can-opt-for-with-a-bachelor-s-degree-in-psychology",
      ],
      [
        "top-10-jobs-you-can-optdfor-with-a-bachelor-s-degree-in-psychology",
        "top-10-jobs-you-can-opt-for-with-a-bachelor-s-degree-in-psychology",
      ],
      ["Statistics-in-Poology", "Statistics-in-Psychology"],
      [
        "abnormal-psychology-know-more-than-what-ve-heard",
        "abnormal-psychology-know-more-than-what-you-ve-heard",
      ],
      [
        "child-psychology-course",
        "understanding-children-better-exploring-child-psychology-courses",
      ],
      ["lessons-from-krishna-s-teachings", "lessons-from-lord-krishna-s-teachings"],
      ["post-graduate-diploma-in-life-coach", "post-graduate-diploma-in-life-coaching"],
      [
        "the-cost-of-ignoring-mental-health-at-work",
        "the-high-cost-of-ignoring-mental-health-at-work",
      ],
      [
        "the-importance-of-our-daily-life-understanding-ourselves-and-the-world-around-us",
        "the-importance-of-psychology-in-our-daily-life-understanding-ourselves-and-the-world-around-us",
      ],
      [
        "the-importance-of-pressurizing-our-daily-life-understanding-ourselves-and-the-world-around-us",
        "the-importance-of-psychology-in-our-daily-life-understanding-ourselves-and-the-world-around-us",
      ],
      [
        "the-psychology-of-your-playlist-what-your-playlist-say-about-your-mental-state",
        "the-psychology-of-your-playlist-what-your-favorite-songs-say-about-your-mental-state",
      ],
      [
        "type-of-industrial-organizational-psychologist",
        "what-is-industrial-organizational-psychology-",
      ],
    ] as const
  ).map(([from, to]): [string, string] => [`${BLOG}/${from}`, `${BLOG}/${to}`]),

  // Counsellor profiles no longer in the Admin database (or whose old ID now belongs to
  // someone else) go to the counsellor list.
  ...[
    "amit-sharma-counsellor-523",
    "amrita-sikdar-counseling-psychologist-457",
    "aruba-hasan-counseling-psychologist-518",
    "dr-nandini-biswas-assistant-professor-organizational-psychology-krmu-175",
    "dr-suruchi-singh-assistant-professor-psychology-krmu-174",
    "drradhika-goyal-psychologist-173",
    "jyoshita-chauhan-580",
    "masarrat-ahmad-shah-counsellor-499",
    "ms-afreen-fatima-assistant-professor-psychology-krmu-176",
    "muskaan-bajaj-counsellor-522",
    "prachi-tiwari-583",
    "priti-saurabh-535",
    "prrieti-kohli-counsellor-548",
    "s-usha-rani-counseling-psychologist-515",
    "sarika-narula-counsellor-536",
    "shalini-srivastava-counsellor-543",
    "shibani-bhargava-psychotherapist-and-mental-health-coach-533",
    "shivam-dixit2-ceo-co-founder-559",
    "shreosi-mondal-counsellor-33",
    "snigdha-maitra-counsellor-28",
    "sonie-sidhu-psychotherapist-and-counselling-psychologist-525",
    "suman-sinha-counsellor-555",
    "tejas-joshi-counseling-psychologist-526",
  ].map((slug): [string, string] => [`/counsellors-details/${slug}`, COUNSELLORS]),
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/growthcourses",
        destination: "/growth-courses",
        permanent: true,
      },
      // Pages renamed to the URLs Google has indexed (Search Console, 2026-12-09)
      { source: "/faqs", destination: "/faq", permanent: true },
      { source: "/events", destination: "/event", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms-condition", permanent: true },
      // Old-site pages whose content lives elsewhere on this site
      { source: "/blog/:category", destination: "/blog?category=:category", permanent: true },
      { source: "/hiring-partner/:slug", destination: "/#hiring-partners", permanent: true },
      { source: "/personal-counselling", destination: "/counsellors-network", permanent: true },
      ...LEGACY_REDIRECTS.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      // The old site served every page under /index.php/… as well
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/index.php/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
