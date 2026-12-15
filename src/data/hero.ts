export interface HeroChip {
  id: string;
  label: string;
  icon: "online" | "hands-on" | "certificate";
}

export const heroData = {
  pillText: "Registration open",
  pillBadge: "New",
  titleLine1: "Master UI design",
  titleLine2: "from scratch",
  subtitle: "The only design course you need to be among top 1% designers",
  primaryCta: {
    label: "Enroll for March 15",
    href: "/contact",
  },
  secondaryCta: {
    label: "See curriculum",
    href: "/#curriculum",
  },
  chips: [
    { id: "online", label: "Online", icon: "online" },
    { id: "hands-on", label: "Hands-on", icon: "hands-on" },
    { id: "certificate", label: "Certificate", icon: "certificate" },
  ] satisfies HeroChip[],
  dotsBg: "/images/h3rg8pL843Gce8YUfpI0CFi3x3Q.jpg",
  floatingBadgeImage: "/images/xs1XdP0BpJMV1xNTCGxli24VU.png",
  dashboardImage: "/images/bcygVTcaf8kh64Vf1Xwg9Hwej0.png",
  earningCard: {
    label: "Earning",
    value: "128k",
    delta: "37.8%",
    period: "this week",
  },
};
