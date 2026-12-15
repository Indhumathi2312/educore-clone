"use client";

import React, { useState } from "react";
import Link from "next/link";
import { pricingData } from "@/data/pricing";
import { CheckBoxIcon } from "@/components/icons/EducoreIcons";
import { WordReveal, RevealBlock } from "@/components/motion/MotionPrimitives";
import styles from "./PricingSection.module.css";

export function PricingSection() {
  const [installments, setInstallments] = useState(false);

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className="section-pill section-pill--yellow">{pricingData.pill}</span>
          <WordReveal
            as="h2"
            lines={[pricingData.heading]}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        {/* Interactive Billing Toggle */}
        <div className={styles.toggleRow}>
          <button
            type="button"
            className={`${styles.toggleLabel} ${!installments ? styles.toggleLabelActive : ""}`}
            onClick={() => setInstallments(false)}
          >
            {pricingData.toggleOnceLabel}
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={installments}
            aria-label="Toggle between pay once and 3 monthly instalments"
            onClick={() => setInstallments((prev) => !prev)}
            className={`${styles.switchTrack} ${installments ? styles.switchTrackOn : ""}`}
          >
            <span className={`${styles.switchThumb} ${installments ? styles.switchThumbOn : ""}`} />
          </button>

          <button
            type="button"
            className={`${styles.toggleLabel} ${installments ? styles.toggleLabelActive : ""}`}
            onClick={() => setInstallments(true)}
          >
            {pricingData.toggleInstallmentLabel}
          </button>
        </div>

        {/* 3 Pricing Cards */}
        <RevealBlock className={styles.cardsGrid}>
          {pricingData.tiers.map((tier) => {
            const isPopular = Boolean(tier.popular);
            const displayPrice = installments ? tier.priceInstallment : tier.priceOnce;
            const displaySub = installments ? tier.installmentSubtitle : tier.onceSubtitle;

            return (
              <div
                key={tier.id}
                className={`${styles.cardOuter} ${isPopular ? styles.cardOuterPopular : ""}`}
              >
                {isPopular && tier.popularLabel && (
                  <div className={styles.popularTab}>
                    <span className="type-body-sm" style={{ color: "var(--token-white)", fontWeight: 700 }}>
                      {tier.popularLabel}
                    </span>
                  </div>
                )}

                <article
                  className={`${styles.card} ${isPopular ? styles.cardPopular : ""}`}
                >
                  {isPopular && tier.decorationImage && (
                    <img
                      src={tier.decorationImage}
                      alt=""
                      width={189}
                      height={189}
                      className={styles.popularDecoration}
                    />
                  )}

                  <div className={styles.cardBody}>
                    <div className={styles.cardHeader}>
                      <h6 className="type-h6">{tier.name}</h6>
                      <div key={`${tier.id}-${installments}`} className={`${styles.priceBlock} ${styles.priceSwap}`}>
                        <div className={`type-h3 ${styles.priceValue}`}>{displayPrice}</div>
                        <p className="type-body-sm" style={{ color: "var(--token-text-body)" }}>
                          {displaySub}
                        </p>
                      </div>
                    </div>

                    <div className={styles.divider} />

                    <ul className={styles.featuresList}>
                      {tier.features.map((feat) => (
                        <li key={feat} className={styles.featureItem}>
                          <span className={styles.checkPill}>
                            <CheckBoxIcon size={14} color="#0f0f0f" />
                          </span>
                          <span className="type-body-sm" style={{ color: "var(--token-dark)" }}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`${tier.ctaHref}&billing=${installments ? "installments" : "once"}`}
                    className={`${isPopular ? "btn-primary-pill" : "btn-white-pill"} type-btn-lg ${styles.cardCta}`}
                  >
                    {tier.ctaLabel}
                  </Link>
                </article>
              </div>
            );
          })}
        </RevealBlock>
      </div>
    </section>
  );
}
