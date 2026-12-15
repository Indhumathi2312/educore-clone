import React from "react";
import type { Metadata } from "next";
import { legalPagesData } from "@/data/extras";
import styles from "@/components/sections/Subpage.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Educore",
};

export default function PrivacyPolicyPage() {
  const { privacy } = legalPagesData;
  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className="section-pill section-pill--light">{privacy.pill}</span>
          <h1 className="type-h2">{privacy.title}</h1>
          <p className="type-body-sm" style={{ color: "var(--token-text-subtle)" }}>
            {privacy.updated}
          </p>
        </div>

        <div className={styles.legalCards}>
          {privacy.sections.map((sec) => (
            <article key={sec.heading} className={styles.legalCard}>
              <h2 className="type-h6">{sec.heading}</h2>
              <p className="type-body" style={{ color: "var(--token-text-secondary)" }}>
                {sec.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
