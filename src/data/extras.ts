export interface CommunitySlide {
  id: string;
  label: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const starterKitData = {
  pill: "Free Ebook + Training",
  headingLines: ["The UI/UX", "Starter Kit"],
  offerBadge: "Free 52 pages",
  offerDescription:
    "A 52-page ebook plus a 10-minute video training. Everything we wish someone had handed us on day one — yours free.",
  playDesktopLabel: "Play video training · 10 mins",
  playMobileLabel: "Play video training",
  ebookImage: "/images/oUJYd677iTPebKMq4kPjDogC8R4.png",
  editionLines: ["Vol. 01", "2026 Edition"],
  signupDecoration: "/images/isnY75TajQoOlOjCjDHjXRV0vc.png",
  checklist: [
    "52-page UI/UX fundamentals ebook (PDF)",
    "10-min video training: How designers actually get hired",
    "Figma starter file with 30+ components",
    "Portfolio case-study template",
  ],
  emailPlaceholder: "you@domain.com",
  submitLabel: "Enroll now",
  footerText: "Join 4,000+ designers. No spam, unsubscribe anytime.",
  videoTraining: {
    title: "How Designers Actually Get Hired (10-min Training)",
    chapters: [
      { time: "00:00", title: "Why most junior portfolios get skipped in 15 seconds" },
      { time: "02:30", title: "Anatomy of a high-signal product case study" },
      { time: "05:45", title: "How hiring managers evaluate visual craft vs. process" },
      { time: "08:15", title: "Your 30-day roadmap to interview readiness" },
    ],
  },
};

export const communityData = {
  icon: "/images/txpDPjU2TuUquYdWmM2P0KqtZJo.png",
  heading: "A Real Community",
  ctaLabel: "Join the community",
  ctaHref: "/contact",
  prevIcon: "/images/eI5802hvVAN3oquV3AVEIVuj8sk.svg",
  nextIcon: "/images/fiFmIhkschpiwyCInWgo6Sen24.svg",
  slides: [
    {
      id: "la",
      label: "Demo Day LA",
      image: "/images/DjsjmnrDfcX7i09aTaHAZ6iaYVU.jpg",
    },
    {
      id: "sf",
      label: "Workshop SF",
      image: "/images/fueTNfJTCvpIzVQHz5WbYyg0.jpg",
    },
    {
      id: "nyc",
      label: "Meet-up NYC",
      image: "/images/x9h4STkBJk0XFjxL0Ug2Lotnes.jpg",
    },
    {
      id: "hack",
      label: "Hack Night",
      image: "/images/hVaa94QBSjee799Qj0vVRg4V58.jpg",
    },
    {
      id: "austin",
      label: "Mixer Austin",
      image: "/images/AJneuQXyAeC2DOXDdlzV9KiBoY4.jpg",
    },
  ] satisfies CommunitySlide[],
};

export const faqData = {
  headingLines: ["Questions?", "Good"],
  items: [
    {
      id: "q1",
      question: "Do I need design experience?",
      answer:
        "Nope. We start from absolute zero and walk you through fundamentals before touching Figma.",
    },
    {
      id: "q2",
      question: "How much time per week?",
      answer:
        "Plan for 6–8 hours a week — a mix of lessons, hands-on projects, and live critique. Go faster or slower; you keep lifetime access.",
    },
    {
      id: "q3",
      question: "Is there a payment plan?",
      answer:
        "Yes. You can pay once, or split your enrollment into 3 interest-free instalments at checkout.",
    },
    {
      id: "q4",
      question: "What if I fall behind?",
      answer:
        "No problem. Every session is recorded and you keep lifetime access, so you can catch up whenever it suits you.",
    },
    {
      id: "q5",
      question: "Will I get a certificate?",
      answer:
        "Yes — you’ll earn a verified certificate of completion to share on LinkedIn and with employers.",
    },
    {
      id: "q6",
      question: "Do you help with placement?",
      answer:
        "Absolutely. You’ll get portfolio reviews, mock interviews, and warm intros to our hiring-partner network.",
    },
  ] satisfies FaqItem[],
  footerPrompt: "Do you have any questions?",
  footerCta: {
    label: "Get in touch with us",
    href: "/contact",
  },
};

export const contactPageData = {
  pill: "Contact",
  heading: "Get in touch",
  subheading:
    "Reach out about enrollment, curriculum, or team training. Direct response as soon as possible, typically within 24 hours.",
  tracks: [
    { id: "self-paced", label: "Self-paced" },
    { id: "cohort", label: "Cohort" },
    { id: "mentorship", label: "1-on-1 Mentorship" },
  ],
  highlights: [
    "Next live cohort starts March 15, 2026",
    "14-day no-questions-asked refund policy",
    "Employer sponsorship invoices available",
    "Direct mentor feedback within 24 hours",
  ],
};

export const legalPagesData = {
  privacy: {
    pill: "Legal",
    title: "Privacy Policy",
    updated: "Last updated: March 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you enroll in Educore, download the UI/UX Starter Kit, or contact our team, we collect your name, email address, selected cohort track, and any portfolio links you choose to share for critique.",
      },
      {
        heading: "2. How We Use Your Data",
        body: "We use your information strictly to deliver course materials, schedule live critique sessions, issue completion certificates, and respond to enrollment inquiries. We never sell student data to third parties.",
      },
      {
        heading: "3. Cookies & Analytics",
        body: "Educore uses lightweight, privacy-friendly session storage and essential cookies to remember your preferences and keep your learning portal secure.",
      },
      {
        heading: "4. Contact & Deletion Requests",
        body: "You can unsubscribe from emails or request full deletion of your student profile at any time by emailing privacy@educore.design.",
      },
    ],
  },
  terms: {
    pill: "Legal",
    title: "Terms & Conditions",
    updated: "Last updated: March 2026",
    sections: [
      {
        heading: "1. Enrollment & Access",
        body: "Enrolling in any Educore tier grants you a single-user, non-transferable license for lifetime access to recorded curriculum lessons, starter kits, and community archives.",
      },
      {
        heading: "2. 14-Day Refund Guarantee",
        body: "If you decide Educore is not the right fit within 14 days of cohort kickoff or purchase, contact support for a full refund.",
      },
      {
        heading: "3. Community Code of Conduct",
        body: "Critiques must remain constructive, respectful, and focused on craft. Harassment or sharing private student work externally without consent is not permitted.",
      },
      {
        heading: "4. Intellectual Property",
        body: "You retain 100% ownership of every project, case study, and Figma system you design during the program.",
      },
    ],
  },
};
