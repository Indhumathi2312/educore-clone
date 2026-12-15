import React from "react";
import type { Metadata } from "next";
import { legalPagesData } from "@/data/extras";
import styles from "@/components/sections/Subpage.module.css";

export const metadata: Metadata = {
  title: "Terms & Conditions | Educore",
};

export default function TermsPage() {
  const { terms } = legalPagesData;
  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className="section-pill section-pill--light">{terms.pill}</span>
          <h1 className="type-h2">{terms.title}</h1>
          <p className="type-body-sm" style={{ color: "var(--token-text-subtle)" }}>
            {terms.updated}
          </p>
        </div>

        <div className={styles.legalCards}>
          {terms.sections.map((sec) => (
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
