import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Educore — Online UI/UX Design Course & Cohort",
  description:
    "Master UI design from scratch. The only design course you need to be among top 1% designers — 12 weeks, 6 modules, live critique, and real placements.",
  icons: {
    icon: [
      { url: "/images/r3JNLp2UxCUzbub6sQqCJEX80_1.svg", media: "(prefers-color-scheme: light)" },
      { url: "/images/LAAv083kUs18ZWVsEW23Q1e3w.svg", media: "(prefers-color-scheme: dark)" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
