export interface FeaturedLogo {
  name: string;
  icon: string;
}

export interface BentoFeatureCard {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  icon: "direction" | "build" | "job";
}

export const featuredData = {
  heading: "Featured on",
  logos: [
    { name: "FinTrack", icon: "/images/El4ddrCiz4xnCwCA1CywESkdw4o.svg" },
    { name: "AeroEdge", icon: "/images/rdYU6iifW32rY5OlonEbXXPmuaY.svg" },
    { name: "GemniTrade", icon: "/images/ctj96iOg5SPWl2RjFPjxh4sOur0.svg" },
    { name: "SyncForge", icon: "/images/nkfdySpVxORjrdn1NGEdKOrNk0.svg" },
    { name: "CoreSage", icon: "/images/gVEvnfoYM7jso1sfZ02Aa0M3XhY.svg" },
  ] satisfies FeaturedLogo[],
};

export const overviewData = {
  icon: "/images/T9Om8Wc8LM2Kc0lyhY1PU1bNHA.svg",
  headingLines: ["A Real craft.", "Taught properly."],
  basicsCard: {
    title: "Learn the basics everyone skips",
    swatches: ["#60e2e1", "#6d50ff", "#b2fc6a", "#fccc6c", "#fb75f4"],
    sizes: ["S", "M", "L", "XL"] as const,
    defaultSize: "L" as const,
  },
  portfolioCard: {
    title: "Build a portfolio of 6 real projects",
    image: "/images/p30PqclwvTmYW9fU6sGwote2LAg.png",
  },
  liveMapCard: {
    image: "/images/GKDGSCupHKmt3DGomEzTSm3zDuk.png",
  },
  critiqueCard: {
    title: "Get weekly 1:1 critique from working pros",
    images: [
      {
        src: "/images/qKaqyTKp3pQOMGPldDY0OzZzgyk.jpg",
        alt: "Design mentor reviewing interface layout",
      },
      {
        src: "/images/rxweHggRopOpcEpvtq93fIEsn8.jpg",
        alt: "Product designer presenting prototype critique",
      },
    ],
  },
  jobReadyCard: {
    title: "Job-ready in 12 weeks, no fluff",
    image: "/images/nEdQ0Tvpm1KfdAQ4dimIUvZWOY.png",
  },
  featureCards: [
    {
      id: "direction",
      title: "Find Your Direction",
      description:
        "Map a path from beginner to portfolio-ready designer in 12 weeks.",
      bgColor: "#60e2e1",
      icon: "direction",
    },
    {
      id: "build",
      title: "Build Real Things",
      description:
        "Ship 6 case studies, not toy exercises. Things you can show employers.",
      bgColor: "#fb75f4",
      icon: "build",
    },
    {
      id: "job",
      title: "Land the Job",
      description:
        "Career coaching, mock interviews, and a hiring partner network.",
      bgColor: "#fccc6c",
      icon: "job",
    },
  ] satisfies BentoFeatureCard[],
};
