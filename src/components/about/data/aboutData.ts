export interface LeaderMember {
  id: number;
  name: string;
  designation: string;
  image: string;
  linkedin: string;
}

export interface TeamMember {
  id: number;
  name: string;
  designation: string;
  image: string;
  type: "core" | "legal" | "executive";
}

export interface AccreditationItem {
  id: number;
  title: string;
  number: string;
}

export interface WorkCultureTestimonial {
  id: number;
  title: string;
  description: string;
  name: string;
  image: string;
}

export interface WhyPillar {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export const WHY_PILLARS: WhyPillar[] = [
  {
    id: 1,
    title: "Live Interactive Classes:",
    description:
      "Embrace the flexibility of online learning, enabling you to maintain a healthy work-life balance. Engage with psychologists and trainers in interactive learning sessions designed to maximize collaboration and learning outcomes",
    icon: "fal fa-users-class",
  },
  {
    id: 2,
    title: "Mentorship Support:",
    description:
      "Get 1 on 1 mentorship sessions with your assigned mentor to receive guidance tailored to your career path.",
    icon: "fal fa-tv-alt",
  },
  {
    id: 3,
    title: "Scholarship Opportunities:",
    description:
      "Discover eligibility-based scholarship programs tailored for your personal and professional development.",
    icon: "fal fa-user-headset",
  },
  {
    id: 4,
    title: "Networking Opportunities:",
    description:
      "Learn with like minded individuals and get access to a network of 10,000+ Psychologists and Counsellors.",
    icon: "fal fa-shield-check",
  },
  {
    id: 5,
    title: "Skill Development:",
    description:
      "Prepare for real-world challenges with skill driven programs supported by real-life case studies to equip yourself with today’s fast moving world.",
    icon: "fal fa-users-class",
  },
  {
    id: 6,
    title: "Expert Faculty:",
    description:
      "Learn from industry experts and psychologists with MPhil, PhD, and/or 10+ years of experience.",
    icon: "fal fa-tv-alt",
  },
  {
    id: 7,
    title: "Career Continuity:",
    description:
      "Acquire skills without a career break—earn credit points for your existing job with your online live interactive classes.",
    icon: "fal fa-user-headset",
  },
];

export const LEADERS: LeaderMember[] = [
  {
    id: 1,
    name: "Bobby Thakur",
    designation: "Founder & CEO",
    image: "/about/bobby-sir-1715950400.jpg",
    linkedin: "https://www.linkedin.com/in/bobby-thakur-ceo-counsel-india/",
  },
  {
    id: 2,
    name: "Kamal Pande",
    designation: "Chief Financial Officer",
    image: "/about/kamal-sir-1715949024.jpg",
    linkedin: " /",
  },
];

export const CORE_TEAM: TeamMember[] = [
  {
    id: 1,
    name: "Sapna Singh",
    designation: "Finance Associate",
    image: "/about/sapna-finance-photo-1756911088.jpeg",
    type: "core",
  },
  {
    id: 2,
    name: "Shubham Sharma",
    designation: "Sr. Manager - Business Development & Operations",
    image: "/about/shubham-1753159155.jpeg",
    type: "core",
  },
  {
    id: 3,
    name: "Deepanjali Soni",
    designation: "Assistant HR Manager",
    image: "/about/deepanjali-1753159327.jpeg",
    type: "core",
  },
  {
    id: 4,
    name: "Rocky Bhati",
    designation: "Compliance Officer",
    image: "/about/rocky-1753159466.jpeg",
    type: "core",
  },
  {
    id: 5,
    name: "Shubham",
    designation: "Marketing Manager",
    image: "/about/shubham.jpg",
    type: "core",
  },
];

export const LEGAL_TEAM: TeamMember[] = [
  {
    id: 1,
    name: "Nitin Dev Purohit",
    designation: "Consultant and Management Lawyer",
    image: "/about/3-1716458706.jpeg",
    type: "legal",
  },
  {
    id: 2,
    name: "Nitya Bansal",
    designation: "Legal Consultant",
    image: "/about/1-1716458651.jpg",
    type: "legal",
  },
  {
    id: 3,
    name: "Gaurav Kochhar",
    designation: "Legal Consultant",
    image: "/about/2-1716458535.jpg",
    type: "legal",
  },
];

export const ACCREDITATIONS: AccreditationItem[] = [
  {
    id: 1,
    title: "GST NO.",
    number: "09AAICC6447N1Z0",
  },
  {
    id: 2,
    title: "ISO NO.",
    number: "20ZQCG6400Q",
  },
  {
    id: 3,
    title: "Trade Mark No.",
    number: "4545265",
  },
  {
    id: 4,
    title: "MSME Reg. No.",
    number: "DL08D0028179",
  },
  {
    id: 5,
    title: "Incorporation No.",
    number: "09AAICC6447N1Z0",
  },
  {
    id: 6,
    title: "Startup India Certificate NO.",
    number: "DIPP88608",
  },
];

export const WORK_CULTURE_TESTIMONIALS: WorkCultureTestimonial[] = [
  {
    id: 2,
    title: "Very Natural",
    description:
      "The work culture of Counsel India is very natural, the environment here is like working all together as a family where growth is the primary objective.",
    name: "Mansa",
    image: "/about/mansa.jpg",
  },
  {
    id: 3,
    title: "Highly Driven",
    description:
      "The work culture is amazing at counsel India. You will get highly driven and committed colleagues. Great place to work.",
    name: "Piyali Paul",
    image: "/about/piyali-paul.jpg",
  },
  {
    id: 4,
    title: "Motivated",
    description:
      "Counsel India is like another home to me. I started my journey as an intern and am now a full-time employee. The work culture and environment are amazing which always motivated me in every part of my life.",
    name: "Himani Khatter",
    image: "/about/1147366070-1688707163.jpg",
  },
  {
    id: 5,
    title: "Growth",
    description:
      "I started my journey in counsel India as an Academic counsellor. And I can proudly say that it is the best platform for growth and practical exposure as within 6 months, it given great positional and financial growth. All credit goes to the management and environment of counsel India.",
    name: "Aparna",
    image: "/about/464286759-1688711821.jpg",
  },
  {
    id: 6,
    title: "Great Opportunities",
    description:
      "Counsel India is a great place with great opportunities, I found a peaceful environment and life-transforming learning",
    name: "Manish Kumar",
    image: "/about/manish-kumar.jpg",
  },
  {
    id: 1,
    title: "Exponential Growth",
    description:
      "Best Edtech working culture due to fixed working hours, female health care policies, monthly team building activities, and exponential growth plan for all its employees.",
    name: "Megha Sood",
    image: "/about/megha-sood.jpg",
  },
];

export const GALAXY_GALLERY = [
  "/about/338578623-1698382876.jpeg",
  "/about/415970360-809059454566800-1053203412057512723-n-1710501130.jpg",
  "/about/img-8189-1-1710501078.jpg",
  "/about/whatsapp-image-2024-03-12-at-14-51-23-83c61cc1-1710501064.jpg",
  "/about/whatsapp-image-2024-03-12-at-14-49-54-173322b1-1710501055.jpg",
  "/about/whatsapp-image-2024-03-12-at-14-49-39-06ee14ec-1710501042.jpg",
  "/about/whatsapp-image-2024-03-12-at-14-48-50-641c1c82-1710501020.jpg",
  "/about/1141444435-1698382906.jpg",
  "/about/1882158784-1698382894.jpeg",
  "/about/1990991587-1688810757.jpeg",
  "/about/1045414957-1688810729.jpeg",
  "/about/29596432-1681971037.jpg",
  "/about/832671247-1681971045.jpg",
  "/about/2115354674-1681971062.jpg",
  "/about/1563287590-1681971083.jpg",
  "/about/1631383719-1681971092.jpg",
  "/about/974424252-1681971102.jpg",
  "/about/1853987155-1681971110.jpg",
];
