/** Events come from Admin → Events (admin /api/events). */

export interface Speaker {
  id: number;
  name: string;
  designation: string;
  image: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface KeyFeatureItem {
  title: string;
  description: string;
}

/** One card on the /event list and the home page slider. */
export interface EventSummary {
  id: string;
  slug: string;
  name: string;
  image: string;
  date: string;
  address: string;
  type: string;
}

/** Everything the /events/<slug> page shows. */
export interface EventDetail {
  id: string;
  slug: string;
  name: string;
  banner: string;
  address: string;
  date: string;
  time: string;
  type: string;
  price: number;
  seats: string;
  paymentLink: string;
  about: string[];
  perks: string[];
  keyFeatures?: KeyFeatureItem[];
  areasFocused: string[];
  keyBenefits: string[];
  speakers: Speaker[];
  faqs: FaqItem[];
}
