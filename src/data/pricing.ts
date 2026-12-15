export interface PricingTier {
  id: string;
  name: string;
  priceOnce: string;
  priceInstallment: string;
  onceSubtitle: string;
  installmentSubtitle: string;
  popular?: boolean;
  popularLabel?: string;
  decorationImage?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface StatCardItem {
  id: string;
  value: string;
  label: string;
  icon: "exercises" | "videos" | "hours" | "lifetime";
}

export const pricingData = {
  pill: "Pricing",
  heading: "Pick your path",
  toggleOnceLabel: "Pay once",
  toggleInstallmentLabel: "Pay in 3 instalments",
  tiers: [
    {
      id: "self-paced",
      name: "Self-paced",
      priceOnce: "$599",
      priceInstallment: "$200",
      onceSubtitle: "One-time enrollment",
      installmentSubtitle: "× 3 instalments",
      features: [
        "All 6 modules, lifetime access",
        "Project briefs + critique library",
        "Private community access",
        "Certificate on completion",
      ],
      ctaLabel: "Enroll now",
      ctaHref: "/contact?plan=self-paced",
    },
    {
      id: "cohort",
      name: "Cohort",
      priceOnce: "$1499",
      priceInstallment: "$500",
      onceSubtitle: "One-time enrollment",
      installmentSubtitle: "× 3 instalments",
      popular: true,
      popularLabel: "Most popular",
      decorationImage: "/images/Gb5ERAouGuzy9voS8XecFoJ0kQ.png",
      features: [
        "Everything in Self-Paced",
        "Live 12-week cohort",
        "Weekly 1:1 critique",
        "Career coaching + mock interviews",
        "Hiring partner network",
      ],
      ctaLabel: "Enroll now",
      ctaHref: "/contact?plan=cohort",
    },
    {
      id: "mentorship",
      name: "1-on-1 Mentorship",
      priceOnce: "$3,499",
      priceInstallment: "$1,166",
      onceSubtitle: "One-time enrollment",
      installmentSubtitle: "× 3 instalments",
      features: [
        "Everything in Cohort",
        "Dedicated mentor (10+ yrs)",
        "Weekly 1:1 video calls",
        "Resume + portfolio audit",
        "Direct intros to hiring partners",
      ],
      ctaLabel: "Enroll now",
      ctaHref: "/contact?plan=mentorship",
    },
  ] satisfies PricingTier[],
};

export const statsData = {
  heading: "Your design skills, sharper than before",
  cards: [
    {
      id: "exercises",
      value: "30+",
      label: "Hands-On Exercises",
      icon: "exercises",
    },
    {
      id: "videos",
      value: "150+",
      label: "Video lessons",
      icon: "videos",
    },
    {
      id: "hours",
      value: "600+",
      label: "Hours of content",
      icon: "hours",
    },
    {
      id: "lifetime",
      value: "∞",
      label: "Lifetime access",
      icon: "lifetime",
    },
  ] satisfies StatCardItem[],
};
