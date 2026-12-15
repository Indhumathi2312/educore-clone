export interface ProjectSlide {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  image: string;
  rotation: number;
}

export interface StudentShowcaseSlide {
  id: string;
  title: string;
  image: string;
}

export const projectBuildData = {
  icon: "/images/qSKwUla55uGtI6w2N20EiQXSIE.png",
  headingLines: ["The project", "you’ll build"],
  prevIcon: "/images/eI5802hvVAN3oquV3AVEIVuj8sk.svg",
  nextIcon: "/images/fiFmIhkschpiwyCInWgo6Sen24.svg",
  slides: [
    {
      id: "wireframe",
      title: "Wireframe",
      description: "Pen, paper, and Figjam. Map the flow before pushing pixels.",
      image: "/images/5Rqq0v2QkBLl0fmAvkYBdez3M.png",
    },
    {
      id: "visual-design",
      title: "Visual Design",
      description:
        "Type, color, and layout. Turn structure into something people want to use.",
      image: "/images/MuYKWe9oGKLZ6z0XKNKwniWY4is.png",
    },
    {
      id: "components",
      title: "Components",
      description:
        "Build a system, not just screens. Reusable, consistent, scalable.",
      image: "/images/Bwrr4ChlTMfdWwSK38pwZhARzU.png",
    },
    {
      id: "handoff",
      title: "Handoff",
      description:
        "Specs, tokens, and dev-ready files. Ship with confidence.",
      image: "/images/JAae1gXdhBrMorgJpmn4id8pTk.png",
    },
  ] satisfies ProjectSlide[],
};

export const processData = {
  pill: "How it works",
  headingLines: ["Four steps.", "Twelve weeks."],
  steps: [
    {
      number: "01",
      title: "Enroll",
      description: "Pick a path and reserve your spot.",
      image: "/images/xy59INTkbaFDXuEBaNtnCIkYbmE.png",
      rotation: -3,
    },
    {
      number: "02",
      title: "Join Cohort",
      description: "Meet your peers and instructor on day one.",
      image: "/images/espxxtyQ2CHtuS7kfZkDTN2SGgM.png",
      rotation: 1,
    },
    {
      number: "03",
      title: "Build Projects",
      description: "Ship six real portfolio pieces in 12 weeks.",
      image: "/images/6XbyFnIQzEPPofUhXBK3sJUMeS0.png",
      rotation: -5,
    },
    {
      number: "04",
      title: "Get Placed",
      description: "Hiring partner intros and 1:1 career coaching.",
      image: "/images/WItO1v459z8gC839R26FMKNhulc.png",
      rotation: 3,
    },
  ] satisfies ProcessStep[],
};

export const studentShowcaseData = {
  icon: "/images/qSKwUla55uGtI6w2N20EiQXSIE.png",
  heading: "What our students built",
  slides: [
    {
      id: "project-1",
      title: "Fintech Portfolio & Cashflow Dashboard",
      image: "/images/hXp551Q6vZXgylaK7WRGUFyzs.png",
    },
    {
      id: "project-2",
      title: "Collaborative Product Roadmap Workspace",
      image: "/images/CSR8oq3kafzqCcO4R9uKkUTiJrw.png",
    },
    {
      id: "project-3",
      title: "Mobile Banking & Smart Savings Companion",
      image: "/images/HIhqvqLsi9zox1sAO7aRNRAD0A.png",
    },
    {
      id: "project-4",
      title: "AI Analytics & Metric Explorer Interface",
      image: "/images/IClhNzoSV7YxtgQeLLYY3IlbcI4.png",
    },
    {
      id: "project-5",
      title: "Developer Docs & Design Token Studio",
      image: "/images/NaITyYLgNoezdQME8t1B9UPtPpQ.png",
    },
    {
      id: "project-6",
      title: "Telehealth Booking & Patient Portal",
      image: "/images/kFs1ll2f111crznHbLAkYSfWv2Q.png",
    },
  ] satisfies StudentShowcaseSlide[],
};
