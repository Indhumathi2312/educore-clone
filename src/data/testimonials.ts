export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  image: string;
  rating: number;
}

export const testimonialsData = {
  pill: "Testimonials",
  heading: "Don’t take our word",
  prevIcon: "/images/pUCVyIoeyy04ug25AP5EvHTnsuE.svg",
  nextIcon: "/images/pPud8Gc5uyGE7nDJDkTV9O45hJM.svg",
  items: [
    {
      id: "t1",
      quote:
        "The hands-on projects and real-world examples gave me the confidence to tackle complex design challenges. Educore made all the difference in my career pivot.",
      name: "Dwayne Johnson",
      role: "Senior Product Designer @ Google",
      image: "/images/Z8fJSPwSSoKEGkKZqIKBHsqc.jpg",
      rating: 5,
    },
    {
      id: "t2",
      quote:
        "I went from zero portfolio to three offers in twelve weeks. The critique sessions alone were worth the entire program.",
      name: "Marcus Chen",
      role: "Product Designer @ Stripe",
      image: "/images/rUoRfHQCrYrN1HCZrtqeFylYK9E.jpg",
      rating: 5,
    },
    {
      id: "t3",
      quote:
        "The mentorship felt personal, not scripted. Every project pushed me to think like a designer, not just push pixels.",
      name: "Priya Patel",
      role: "UX Designer @ Airbnb",
      image: "/images/Al3h7iN1AY4RZBQcSM3pe1fsps.jpg",
      rating: 5,
    },
    {
      id: "t4",
      quote:
        "Educore taught me the parts design school skips — real briefs, real feedback, real deadlines. That’s what got me hired.",
      name: "James Okafor",
      role: "Design Lead @ Spotify",
      image: "/images/LSifG1XSCAAzb8LNAetCkUMe8.jpg",
      rating: 5,
    },
    {
      id: "t5",
      quote:
        "I was nervous about switching careers at 30. The structure and community made it feel completely achievable.",
      name: "Elena Rossi",
      role: "Product Designer @ Figma",
      image: "/images/gqTY8WGcWArcaGYtCvrR9e58w0.jpg",
      rating: 5,
    },
    {
      id: "t6",
      quote:
        "By week six I was shipping case studies I was genuinely proud of. The portfolio template is a cheat code.",
      name: "David Kim",
      role: "UX Designer @ Notion",
      image: "/images/Z2T0ehdSdVFsCDLsyjahqiM6IY.jpg",
      rating: 5,
    },
  ] satisfies TestimonialItem[],
};
