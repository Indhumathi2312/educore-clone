"use client";

import React, { useState } from "react";
import { overviewData } from "@/data/overview";
import {
  DirectionIcon,
  LayersIcon,
  LaptopIcon,
  TextAlignBarsSvg,
} from "@/components/icons/EducoreIcons";
import styles from "./OverviewSection.module.css";

function FeatureIcon({ type }: { type: "direction" | "build" | "job" }) {
  if (type === "direction") return <DirectionIcon />;
  if (type === "build") return <LayersIcon />;
  return <LaptopIcon />;
}

export function OverviewSection() {
  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L" | "XL">(
    overviewData.basicsCard.defaultSize
  );
  const [activeSwatch, setActiveSwatch] = useState<number>(1);

  return (
    <section id="overview" className={styles.section}>
      <div className={styles.inner}>
        {/* Heading Group */}
        <div className={styles.headingGroup}>
          <div className="icon-badge-dark">
            <img src={overviewData.icon} alt="" width={12} height={14} />
          </div>
          <h2 className={`type-h2 ${styles.heading}`}>
            {overviewData.headingLines[0]}
            <br />
            {overviewData.headingLines[1]}
          </h2>
        </div>

        {/* 3-Column Bento Grid */}
        <div className={styles.bentoGrid}>
          {/* Column 1 */}
          <div className={styles.bentoCol}>
            {/* Basics Card */}
            <div className={styles.basicsCard}>
              <h5 className={`type-h5 ${styles.cardTitle}`}>
                {overviewData.basicsCard.title}
              </h5>

              <div className={styles.basicsVisual}>
                <div className={styles.swatchCard}>
                  <div className={styles.swatchRow}>
                    {overviewData.basicsCard.swatches.map((hex, i) => {
                      const isActive = i === activeSwatch;
                      return (
                        <button
                          key={hex}
                          type="button"
                          aria-label={`Select palette swatch ${i + 1}`}
                          onClick={() => setActiveSwatch(i)}
                          className={`${styles.swatchBox} ${
                            isActive ? styles.swatchActive : ""
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className={styles.sizeCard}>
                  <TextAlignBarsSvg activeSize={selectedSize} />
                  <div className={styles.sizeRow} role="group" aria-label="Spacing scale">
                    {overviewData.basicsCard.sizes.map((sz) => {
                      const active = sz === selectedSize;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`${styles.sizeBtn} ${
                            active ? styles.sizeBtnActive : ""
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Portfolio Card */}
            <div className={styles.portfolioCard}>
              <h5 className={`type-h5 ${styles.cardTitle}`}>
                {overviewData.portfolioCard.title}
              </h5>
              <div className={styles.portfolioMockup}>
                <div className={styles.portfolioGlow} />
                <img
                  src={overviewData.portfolioCard.image}
                  alt="Mobile UI portfolio project preview"
                  width={960}
                  height={1435}
                  loading="lazy"
                  className={styles.portfolioImg}
                />
              </div>
            </div>
          </div>

          {/* Column 2: Tall Live Map Card */}
          <div className={styles.liveMapCard}>
            <img
              src={overviewData.liveMapCard.image}
              alt="Interactive live route design project"
              width={1029}
              height={2003}
              loading="lazy"
              className={styles.liveMapImg}
            />
          </div>

          {/* Column 3 */}
          <div className={styles.bentoCol}>
            {/* Critique Card */}
            <div className={styles.critiqueCard}>
              <h5 className={`type-h5 ${styles.cardTitle}`}>
                {overviewData.critiqueCard.title}
              </h5>

              <div className={styles.critiquePhotos}>
                <div className={styles.critiquePhotoLeft}>
                  <img
                    src={overviewData.critiqueCard.images[0].src}
                    alt={overviewData.critiqueCard.images[0].alt}
                    loading="lazy"
                  />
                </div>
                <div className={styles.critiquePhotoRight}>
                  <img
                    src={overviewData.critiqueCard.images[1].src}
                    alt={overviewData.critiqueCard.images[1].alt}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Job Ready Card */}
            <div className={styles.jobReadyCard}>
              <h5 className={`type-h5 ${styles.cardTitle} ${styles.jobReadyTitle}`}>
                {overviewData.jobReadyCard.title}
              </h5>
              <div className={styles.jobReadyAssetWrap}>
                <img
                  src={overviewData.jobReadyCard.image}
                  alt=""
                  width={339}
                  height={323}
                  loading="lazy"
                  className={styles.jobReadyImg}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Feature Row */}
        <div className={styles.featureRow}>
          {overviewData.featureCards.map((fc) => (
            <div key={fc.id} className={styles.featureCard}>
              <div
                className={styles.featureIconTile}
                style={{ backgroundColor: fc.bgColor }}
              >
                <FeatureIcon type={fc.icon} />
              </div>
              <div className={styles.featureText}>
                <h6 className="type-h6">{fc.title}</h6>
                <p className="type-body" style={{ color: "var(--token-text-body)" }}>
                  {fc.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
