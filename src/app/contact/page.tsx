import React from "react";
import type { Metadata } from "next";
import { contactPageData } from "@/data/extras";
import { ContactForm } from "./ContactForm";
import styles from "@/components/sections/Subpage.module.css";

export const metadata: Metadata = {
  title: "Get in touch | Educore",
  description:
    "Reach out about enrollment, curriculum, or team training. Direct response as soon as possible, typically within 24 hours.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const resolved = await searchParams;

  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className="section-pill section-pill--light">{contactPageData.pill}</span>
          <h1 className="type-h2">{contactPageData.heading}</h1>
          <p className={`type-body-lg ${styles.subtext}`}>{contactPageData.subheading}</p>
        </div>

        <div className={styles.contactGrid}>
          <ContactForm initialPlan={resolved.plan} />

          <aside className={styles.infoCard}>
            <h2 className="type-h5" style={{ color: "var(--token-white)" }}>
              What happens next
            </h2>
            <ul className={styles.highlightsList}>
              {contactPageData.highlights.map((item) => (
                <li key={item} className={styles.highlightItem}>
                  <span className={styles.highlightDot} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
