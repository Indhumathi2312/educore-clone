"use client";

import React, { useState } from "react";
import Link from "next/link";
import { faqData } from "@/data/extras";
import { FaqQuestionIcon, MinusIcon, PlusIcon } from "@/components/icons/EducoreIcons";
import { WordReveal, RevealBlock } from "@/components/motion/MotionPrimitives";
import styles from "./FaqSection.module.css";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(faqData.items[0].id);

  return (
    <section id="faq" aria-labelledby="faq-heading" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className="icon-badge-dark">
            <FaqQuestionIcon />
          </div>
          <WordReveal
            as="h2"
            id="faq-heading"
            lines={faqData.headingLines}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        <RevealBlock className={styles.faqBody}>
          <div className={styles.accordionList}>
            {faqData.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <details
                  key={item.id}
                  open={isOpen}
                  className={`educore-details ${styles.faqItem}`}
                  onToggle={(e) => {
                    const details = e.currentTarget;
                    if (details.open) {
                      setOpenId(item.id);
                    } else if (openId === item.id) {
                      setOpenId("");
                    }
                  }}
                >
                  <summary className={styles.faqSummary}>
                    <span className="type-body-lg" style={{ color: "var(--token-dark)", flex: 1 }}>
                      {item.question}
                    </span>
                    <span className={styles.toggleTile} aria-hidden="true">
                      {isOpen ? (
                        <MinusIcon size={16} color="#0f0f0f" />
                      ) : (
                        <PlusIcon size={16} color="#0f0f0f" />
                      )}
                    </span>
                  </summary>
                  <div className={styles.faqAnswerWrap}>
                    <p className={`type-body ${styles.faqAnswer}`}>{item.answer}</p>
                  </div>
                </details>
              );
            })}
          </div>

          <div className={styles.faqFooter}>
            <span className="type-body" style={{ color: "var(--token-text-body)" }}>
              {faqData.footerPrompt}
            </span>
            <Link href={faqData.footerCta.href} className={styles.contactLink}>
              {faqData.footerCta.label}
            </Link>
          </div>
        </RevealBlock>
      </div>

      <div className={styles.bottomDivider} />
    </section>
  );
}
