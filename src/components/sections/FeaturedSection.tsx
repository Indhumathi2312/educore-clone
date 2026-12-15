import React from "react";
import { featuredData } from "@/data/overview";
import styles from "./FeaturedSection.module.css";

export function FeaturedSection() {
  const repeated = [...featuredData.logos, ...featuredData.logos, ...featuredData.logos, ...featuredData.logos];

  return (
    <section id="featured" className={styles.section}>
      <div className={styles.inner}>
        <p className={`type-body ${styles.heading}`}>{featuredData.heading}</p>

        <div className={styles.tickerMask}>
          <div className="animate-marquee">
            <div className={styles.track}>
              {repeated.map((logo, idx) => (
                <div key={`${logo.name}-${idx}`} className={styles.logoCard}>
                  <img src={logo.icon} alt="" width={24} height={24} className={styles.logoIcon} />
                  <span className="type-h6" style={{ color: "var(--token-dark)" }}>
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
