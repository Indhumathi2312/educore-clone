export interface JobCardItem {
  id: string;
  tag: string;
  description: string;
  image: string;
  bgColor: string;
  textColor: string;
  rotation: number;
}

export interface CurriculumLesson {
  title: string;
  duration: string;
}

export interface CurriculumModule {
  id: string;
  title: string;
  meta: string;
  lessons: CurriculumLesson[];
}

export const careerData = {
  pill: "Why this career",
  headingLines: ["A Job worth", "wanting."],
  cards: [
    {
      id: "high-paying",
      tag: "High Paying",
      description: "Mid-level designers earn $90–140k. Senior roles clear $180k+.",
      image: "/images/eET751mjF0zSD2cRkd9jPOAA0bg.png",
      bgColor: "#6d50ff",
      textColor: "#ffffff",
      rotation: 0,
    },
    {
      id: "growth",
      tag: "Growth Opportunities",
      description: "Design org headcount up 30% YoY across SaaS and fintech.",
      image: "/images/Fk5vhZxwfHOFoOtcsKrD9323bw.png",
      bgColor: "#0f0f0f",
      textColor: "#ffffff",
      rotation: 3,
    },
    {
      id: "no-degree",
      tag: "No Degree Needed",
      description:
        "A strong portfolio beats a diploma. Every hiring manager agrees.",
      image: "/images/zBb0zcbbTVDmBLZR9uqjmVNTH4.png",
      bgColor: "#f4f5f5",
      textColor: "#0f0f0f",
      rotation: -3,
    },
    {
      id: "remote",
      tag: "Work From Home",
      description:
        "Most design roles are remote-first. Work from anywhere, forever.",
      image: "/images/fgxMsYMupZhaLiohyQZNcgGI.png",
      bgColor: "#6d50ff",
      textColor: "#ffffff",
      rotation: 0,
    },
    {
      id: "demand",
      tag: "In Demand",
      description:
        "Companies competing for design talent across every industry.",
      image: "/images/zTSV26HYKQcqeKEfXv7zhyMFk8.png",
      bgColor: "#0f0f0f",
      textColor: "#ffffff",
      rotation: -3,
    },
    {
      id: "impact",
      tag: "Make an Impact",
      description: "Shape products millions of people use every single day.",
      image: "/images/zBb0zcbbTVDmBLZR9uqjmVNTH4.png",
      bgColor: "#f4f5f5",
      textColor: "#0f0f0f",
      rotation: 3,
    },
  ] satisfies JobCardItem[],
};

export const curriculumData = {
  pill: "The Curriculum",
  heading: "12 weeks. 6 modules.",
  modules: [
    {
      id: "foundations",
      title: "Foundations of design",
      meta: "Week 1 · 8 lessons · 10h",
      lessons: [
        { title: "Introduction to Foundations of Design", duration: "2hrs" },
        { title: "Design Principles & Visual hierarchy", duration: "2hrs" },
        { title: "Colour Theory & Typography", duration: "2hrs" },
        { title: "Layout & Grid Systems", duration: "2hrs" },
        { title: "Accessibility & Inclusive Design", duration: "2hrs" },
      ],
    },
    {
      id: "research",
      title: "Research & discovery",
      meta: "Week 2 · 7 lessons · 5h",
      lessons: [
        { title: "User Research Methods", duration: "2hrs" },
        { title: "Competitive Analysis", duration: "2hrs" },
        { title: "Synthesising Insights", duration: "2hrs" },
        { title: "Defining the Problem", duration: "2hrs" },
      ],
    },
    {
      id: "wireframing",
      title: "Wireframing & IA",
      meta: "Week 3–4 · 10 lessons · 6h",
      lessons: [
        { title: "Information Architecture", duration: "2hrs" },
        { title: "User Flows", duration: "2hrs" },
        { title: "Low-Fidelity Wireframes", duration: "2hrs" },
        { title: "Content Hierarchy", duration: "2hrs" },
      ],
    },
    {
      id: "ui-systems",
      title: "UI Systems in Figma",
      meta: "Week 5–7 · 14 lessons · 9h",
      lessons: [
        { title: "Figma Fundamentals", duration: "2hrs" },
        { title: "Auto Layout Mastery", duration: "2hrs" },
        { title: "Components & Variants", duration: "2hrs" },
        { title: "Design Tokens & Styles", duration: "2hrs" },
      ],
    },
    {
      id: "prototyping",
      title: "Prototyping & interaction",
      meta: "Week 8–9 · 9 lessons · 5h",
      lessons: [
        { title: "Interactive Prototypes", duration: "2hrs" },
        { title: "Micro-interactions", duration: "2hrs" },
        { title: "Smart Animate", duration: "2hrs" },
        { title: "Usability Testing", duration: "2hrs" },
      ],
    },
    {
      id: "portfolio",
      title: "Portfolio & career",
      meta: "Week 10–12 · 11 lessons · 7h",
      lessons: [
        { title: "Case Study Writing", duration: "2hrs" },
        { title: "Portfolio Design", duration: "2hrs" },
        { title: "Resume & LinkedIn", duration: "2hrs" },
        { title: "Interview Prep", duration: "2hrs" },
      ],
    },
  ] satisfies CurriculumModule[],
  aboutCard: {
    badge: "About the course",
    heading: "Go from zero to a hired designer in 12 focused weeks.",
    description:
      "A project-based program built around real briefs, live critique, and a portfolio you’ll actually be proud to ship.",
    stats: [
      { value: "36h", label: "of content", icon: "clock" as const },
      { value: "59", label: "lessons", icon: "book" as const },
      { value: "6", label: "projects", icon: "screen" as const },
    ],
    cta: { label: "Enroll now", href: "/contact" },
    rating: "4.9/5",
    ratingSubtext: "Trusted by 4000+ students",
  },
};
