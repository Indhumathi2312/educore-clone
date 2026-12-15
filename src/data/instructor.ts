export interface BrandEducatedLogo {
  name: string;
  src: string;
  width: number;
  height: number;
}

export const instructorData = {
  pill: "Your instructor",
  name: "Jordan Rivera",
  photo: "/images/0PQLsS3DTSS9YcWpV2t9znSzIM.jpg",
  penNibIcon: "/images/cmqjUFaaXblQT3MwSvvuLNQE.svg",
  decorationImage: "/images/aLuZSsIBBRR3LgjIU5W98qWx5yY.png",
  yearsStat: {
    value: "12+",
    label: "Years designing",
  },
  bio: "Former design lead at Linear and Shopify. Has shipped products used by 40M+ people and mentored designers at every level of their career.",
  studentsStat: {
    value: "2,000+",
    label: "Students taught",
  },
  philosophy:
    "Jordan teaches the way they wish someone had taught them: opinionated, hands-on, and allergic to fluff.",
  shippedStat: {
    value: "40+",
    label: "Products Shipped",
  },
  brandsTitle: "Brands educated",
  brands: [
    { name: "Flash", src: "/images/Gr9NNPxdSQ6NhA0wHxt6R8NFw.svg", width: 69, height: 18 },
    { name: "GenZ", src: "/images/zIoZNnBEepoBDXfcgN7eoGGwmM.svg", width: 65, height: 16 },
    { name: "Glossy", src: "/images/CyQoHuCkuYn2YE0V9Sry8c11g9Q.svg", width: 68, height: 18 },
    { name: "Hitech", src: "/images/U42dl22NUliD1vZRaUttOqScA.svg", width: 66, height: 17 },
    { name: "Greenish Mark", src: "/images/y53y4uEsLQJicvWo3RydmpVgcSE.svg", width: 18, height: 16 },
    { name: "Greenish", src: "/images/fOVFwnEr7gumTVb2jS4Wh6Fdoug.svg", width: 64, height: 12 },
  ] satisfies BrandEducatedLogo[],
};
