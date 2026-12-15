"use client";

import React, { useEffect, useRef, useState } from "react";
import { careerData } from "@/data/curriculum";
import { WordReveal } from "@/components/motion/MotionPrimitives";
import styles from "./CareerSection.module.css";

export function CareerSection() {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = scrollAreaRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const current = Math.min(Math.max(-rect.top / total, 0), 1);
      setProgress(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const totalCards = careerData.cards.length;

  return (
    <section id="job" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className="section-pill section-pill--light">{careerData.pill}</span>
          <WordReveal
            as="h2"
            lines={careerData.headingLines}
            className={`type-h2 ${styles.heading}`}
          />
        </div>

        {/* Scroll-Stacked Deck across Desktop, Tablet, and Mobile */}
        <div ref={scrollAreaRef} className={styles.scrollTrack}>
          <div className={styles.stickyStage}>
            {careerData.cards.map((card, index) => {
              // Exact Framer targets #4-#8: top 5 cards peel y: 0 -> -700px sequentially on scroll
              const peelSteps = totalCards - 1;
              const reverseIdx = peelSteps - index;
              const stepSpan = 1 / peelSteps;
              const cardStart = reverseIdx * stepSpan;
              const localProgress = Math.min(
                Math.max((progress - cardStart) / stepSpan, 0),
                1
              );

              const isBottomCard = index === 0;
              const translateY = isBottomCard ? 0 : -localProgress * 700;
              const opacity = isBottomCard
                ? 1
                : Math.max(1 - localProgress * 1.15, 0);

              return (
                <article
                  key={card.id}
                  className={styles.card}
                  style={{
                    backgroundColor: card.bgColor,
                    color: card.textColor,
                    zIndex: index + 1,
                    transform: `translateY(${translateY}px) rotate(${card.rotation}deg)`,
                    opacity,
                    pointerEvents: opacity > 0.1 ? "auto" : "none",
                  }}
                >
                  <div className={styles.cardTop}>
                    <p
                      className="type-body-sm"
                      style={{ color: card.textColor, fontWeight: 700 }}
                    >
                      {card.tag}
                    </p>
                    <h5
                      className="type-h5"
                      style={{ color: card.textColor }}
                    >
                      {card.description}
                    </h5>
                  </div>
                  <img
                    src={card.image}
                    alt=""
                    width={330}
                    height={330}
                    className={styles.cardAsset}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
