import React from "react";
import { instructorData } from "@/data/instructor";
import { WordReveal, RevealBlock } from "@/components/motion/MotionPrimitives";
import styles from "./InstructorSection.module.css";

export function InstructorSection() {
  const repeatedBrands = [...instructorData.brands, ...instructorData.brands];

  return (
    <section id="instructor" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className="section-pill section-pill--light">{instructorData.pill}</span>
          <WordReveal
            as="h2"
            lines={[instructorData.name]}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        <RevealBlock className={styles.body}>
          <div className={styles.cardsRow}>
            {/* Left: Portrait Card with Floating Stat Overlay */}
            <div className={styles.photoCard}>
              <img
                src={instructorData.photo}
                alt={`${instructorData.name} portrait`}
                className={styles.photoImg}
              />
              <div className={styles.yearsStatCard}>
                <div className={styles.statTextCol}>
                  <span className="type-h4">{instructorData.yearsStat.value}</span>
                  <span className="type-body" style={{ color: "var(--token-text-body)" }}>
                    {instructorData.yearsStat.label}
                  </span>
                </div>
                <div className={styles.penIconTile}>
                  <img
                    src={instructorData.penNibIcon}
                    alt=""
                    width={32}
                    height={32}
                  />
                </div>
              </div>
            </div>

            {/* Right: Bio Card + Philosophy Card */}
            <div className={styles.cardsStack}>
              <article className={styles.bioCard}>
                <h5 className={`type-h5 ${styles.bioText}`}>{instructorData.bio}</h5>

                <div className={styles.statTextCol}>
                  <span className="type-h4">{instructorData.studentsStat.value}</span>
                  <span className="type-body" style={{ color: "var(--token-text-body)" }}>
                    {instructorData.studentsStat.label}
                  </span>
                </div>

                <img
                  src={instructorData.decorationImage}
                  alt=""
                  width={360}
                  height={360}
                  className={styles.bioDecoration}
                />
              </article>

              <article className={styles.philosophyCard}>
                <h5 className={`type-h5 ${styles.philosophyText}`}>
                  {instructorData.philosophy}
                </h5>

                <div className={styles.statTextCol}>
                  <span className="type-h4">{instructorData.shippedStat.value}</span>
                  <span className="type-body" style={{ color: "var(--token-text-secondary)" }}>
                    {instructorData.shippedStat.label}
                  </span>
                </div>
              </article>
            </div>
          </div>

          {/* Brands Educated Marquee */}
          <div className={styles.brandsWrap}>
            <p className="type-body" style={{ color: "var(--token-text-body)" }}>
              {instructorData.brandsTitle}
            </p>
            <div className={styles.brandsMask}>
              <div className="animate-marquee-slow">
                <div className={styles.brandsTrack}>
                  {repeatedBrands.map((brand, idx) => (
                    <img
                      key={`${brand.name}-${idx}`}
                      src={brand.src}
                      alt={brand.name}
                      width={brand.width}
                      height={brand.height}
                      className={styles.brandLogo}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
