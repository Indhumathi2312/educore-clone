export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SocialLinkItem {
  name: string;
  href: string;
  icon: string;
}

export const siteConfig = {
  brandName: "Educore",
  tagline:
    "A serious design course with a sense of humor. Cohorts, mentorship, and real placements.",
  logoLight: "/images/r3JNLp2UxCUzbub6sQqCJEX80.svg",
  logoCollapsed: "/images/HJjmhxztt1fqA7Y3pageDmHUCfs.svg",
  logoFooter: "/images/Wpoi0knYzpiRU2nF1zAN514ZI.svg",
  faviconLight: "/images/r3JNLp2UxCUzbub6sQqCJEX80_1.svg",
  faviconDark: "/images/LAAv083kUs18ZWVsEW23Q1e3w.svg",
  announcement: {
    message: "Next cohort starts March 15 — Save $200",
    href: "/#pricing",
  },
  navLinks: [
    { label: "Overview", href: "/#overview" },
    { label: "Curriculum", href: "/#curriculum" },
    { label: "Instructor", href: "/#instructor" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQs", href: "/#faq" },
  ] satisfies NavLinkItem[],
  primaryCta: {
    label: "Enroll now",
    href: "/contact",
  },
  studentAvatars: [
    { src: "/images/LOHdeDsaXtp5tpWfnJYxeYImEDg.png", alt: "Educore graduate portrait" },
    { src: "/images/B7JMVte6itLUSblFnzTMlvymQ.png", alt: "Educore graduate portrait" },
    { src: "/images/TSf3wvWbBcQf9OD6OvMr5KWf8ZQ.png", alt: "Educore graduate portrait" },
    { src: "/images/0RVSyodGfs9CDPU8ETwQhLg1EmE.png", alt: "Educore graduate portrait" },
  ],
  footer: {
    ctaHeading: "Start Your Design Journey Today",
    ctaSubtext:
      "Next cohort kicks off March 15. Seats are capped at 40 to keep critique real.",
    ctaPrimary: { label: "Enroll now", href: "/contact" },
    ctaSecondary: { label: "See curriculum", href: "/#curriculum" },
    decorations: {
      green: "/images/mdWgS5IG7DyJDfxJwweHtKoytM.png",
      orange: "/images/cTTACVy4f2zLM9hLYKyaDsLWrfw.png",
      dotsBg: "/images/h3rg8pL843Gce8YUfpI0CFi3x3Q.jpg",
    },
    sitemapLinks: [
      { label: "Overview", href: "/#overview" },
      { label: "Curriculum", href: "/#curriculum" },
      { label: "Instructor", href: "/#instructor" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQs", href: "/#faq" },
    ] satisfies NavLinkItem[],
    legalLinks: [
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Terms", href: "/legal/terms-and-conditions" },
      { label: "404", href: "/404" },
    ] satisfies NavLinkItem[],
    socials: [
      {
        name: "LinkedIn",
        href: "https://www.linkedin.com/company/educore",
        icon: "/images/38hZozSGelldDOBBqXA1gJGyWM4.svg",
      },
      {
        name: "X",
        href: "https://x.com/educore",
        icon: "/images/Zxztig878flxvuTf8QPcr6UuxGc.svg",
      },
      {
        name: "Instagram",
        href: "https://www.instagram.com/educore",
        icon: "/images/ep9EdI7k5plJRLVpfms49AzsFE.svg",
      },
    ] satisfies SocialLinkItem[],
    studentCountText: "Join 4,000+ students",
    copyright: "©2026 Educore",
    rights: "All Rights reserved",
    madeByHref: "https://oma-kase.com",
  },
};
