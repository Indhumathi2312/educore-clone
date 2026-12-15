"use client";

import React, { useEffect, useRef, useState } from "react";
import { processData } from "@/data/showcase";
import { WordReveal } from "@/components/motion/MotionPrimitives";
import styles from "./ProcessSection.module.css";

export function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const current = Math.min(Math.max(-rect.top / total, 0), 1);
      setProgress(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="process-1" className={styles.section}>
      <div className={styles.inner}>
        {/* Desktop Scroll-Linked Stage */}
        <div ref={trackRef} className={styles.desktopTrack}>
          <div className={styles.stickyHeader}>
            <span className="section-pill section-pill--cyan">{processData.pill}</span>
            <WordReveal
              as="h2"
              lines={processData.headingLines}
              className={`type-h2 ${styles.heading}`}
            />
          </div>

          <div className={styles.stickyCardsRow}>
            {processData.steps.map((step, idx) => {
              // Framer targets #9-#12: each step rises smoothly y: 900 -> 0 across scroll
              const start = idx * 0.16;
              const local = Math.min(Math.max((progress - start) / 0.28, 0), 1);
              const eased = 1 - Math.pow(1 - local, 3);
              const ty = (1 - eased) * 900;

              return (
                <article
                  key={step.number}
                  className={styles.processCard}
                  style={{
                    transform: `translateY(${ty}px) rotate(${step.rotation}deg)`,
                  }}
                >
                  <div className={styles.cardTop}>
                    <div className={styles.stepBadge}>
                      <span className="type-body-sm" style={{ color: "var(--token-dark)", fontWeight: 700 }}>
                        {step.number}
                      </span>
                    </div>
                    <div className={styles.cardText}>
                      <h6 className="type-h6" style={{ textAlign: "center" }}>
                        {step.title}
                      </h6>
                      <p className="type-body" style={{ textAlign: "center", color: "var(--token-text-body)" }}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                  <img
                    src={step.image}
                    alt=""
                    width={242}
                    height={242}
                    className={styles.cardImage}
                  />
                </article>
              );
            })}
          </div>
        </div>

        {/* Tablet & Mobile Horizontal Scroll Layout */}
        <div className={styles.compactLayout}>
          <div className={styles.compactHeader}>
            <span className="section-pill section-pill--cyan">{processData.pill}</span>
            <WordReveal
              as="h2"
              lines={processData.headingLines}
              className={`type-h2 ${styles.heading}`}
            />
          </div>

          <div className={styles.compactRow}>
            {processData.steps.map((step) => (
              <article
                key={step.number}
                className={styles.compactCard}
                style={{ transform: `rotate(${step.rotation}deg)` }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.stepBadge}>
                    <span className="type-body-sm" style={{ color: "var(--token-dark)", fontWeight: 700 }}>
                      {step.number}
                    </span>
                  </div>
                  <div className={styles.cardText}>
                    <h6 className="type-h6" style={{ textAlign: "center" }}>
                      {step.title}
                    </h6>
                    <p className="type-body" style={{ textAlign: "center", color: "var(--token-text-body)" }}>
                      {step.description}
                    </p>
                  </div>
                </div>
                <img
                  src={step.image}
                  alt=""
                  width={220}
                  height={220}
                  loading="lazy"
                  className={styles.cardImage}
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
